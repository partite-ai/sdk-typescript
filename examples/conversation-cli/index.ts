// Starts a conversation with a Partite AI mesh, streams the response events, then sends a
// follow-up request in the same conversation and streams its events too.
//
// Usage: conversation-cli <mesh-id>@<version> <intent> <input-json> [<follow-up-input-json>] [--attach <path>]...
//
// <version> picks the mesh version: a number is a version number, `latest` is the mesh's latest version,
// and anything else is a version label, for example my-mesh@3, my-mesh@latest or my-mesh@prod.
//
// Files given with --attach are uploaded with the initial request. The input message refers to
// an attachment by its file name as `attachment://<filename>`, for example:
//   conversation-cli my-mesh@prod ask '{"question":"summarize attachment://report.pdf"}' \
//       '{"question":"what are the next steps?"}' --attach ./report.pdf
// attachment:// references only resolve against files sent in the same request, so when --attach
// is used the follow-up input is required instead of defaulting to the initial input.
//
// The API key is read from PARTITE_API_KEY.
// Set PARTITE_BASE_URL to talk to a server other than https://api.partite.ai.

import { constants, openAsBlob } from "node:fs";
import { access, stat } from "node:fs/promises";
import { basename, extname } from "node:path";
import { parseArgs } from "node:util";
import { type PartiteAi, PartiteAiClient, PartiteAiError, type Uploadable } from "@partite-ai/sdk";

const USAGE = [
    "usage: conversation-cli <mesh-id>@<version> <intent> <input-json> [<follow-up-input-json>] [--attach <path>]...",
    "  <version> is a version number, `latest`, or a version label",
    "  <follow-up-input-json> defaults to <input-json>, but is required when --attach is given",
].join("\n");

// Content types for common file extensions; anything else is sent as application/octet-stream.
const CONTENT_TYPES: Record<string, string> = {
    ".txt": "text/plain",
    ".md": "text/markdown",
    ".csv": "text/csv",
    ".html": "text/html",
    ".json": "application/json",
    ".xml": "application/xml",
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
};

/** An attachment that has been checked to be a readable file. */
interface Attachment {
    path: string;
    filename: string;
    contentType: string;
    size: number;
}

/** Checks that `path` is a readable file and works out its name, content type and size. */
async function inspectAttachment(path: string): Promise<Attachment | undefined> {
    try {
        const info = await stat(path);
        await access(path, constants.R_OK);
        if (!info.isFile()) {
            return undefined;
        }
        const contentType = CONTENT_TYPES[extname(path).toLowerCase()] ?? "application/octet-stream";
        return { path, filename: basename(path), contentType, size: info.size };
    } catch {
        return undefined;
    }
}

/**
 * Converts an attachment to the SDK's upload type. `openAsBlob` gives a Blob backed by the file
 * on disk, so the contents are read while the request is sent rather than loaded up front, and
 * no file handle stays open afterwards. The filename and contentType become the multipart
 * part's Content-Disposition filename and Content-Type.
 */
async function toUploadable(attachment: Attachment): Promise<Uploadable> {
    return {
        data: await openAsBlob(attachment.path, { type: attachment.contentType }),
        filename: attachment.filename,
        contentType: attachment.contentType,
    };
}

/** Parses a command-line argument that must be a JSON object, or returns undefined. */
function parseJsonObject(text: string): Record<string, unknown> | undefined {
    try {
        const value: unknown = JSON.parse(text);
        if (value !== null && typeof value === "object" && !Array.isArray(value)) {
            return value as Record<string, unknown>;
        }
    } catch {
        // Fall through: invalid JSON is reported the same way as a non-object.
    }
    return undefined;
}

/**
 * Parses `<mesh-id>@<version>` into the mesh to start the conversation on, or returns undefined.
 * The API takes exactly one of a version number, a version label and the latest version, so a mesh ID on
 * its own is rejected rather than defaulting to the latest version.
 */
function parseMesh(text: string): PartiteAi.ConversationMesh | undefined {
    const at = text.lastIndexOf("@");
    const id = text.slice(0, at);
    const version = text.slice(at + 1);
    if (at < 0 || id === "" || version === "") {
        return undefined;
    }
    if (/^[0-9]+$/.test(version)) {
        return { id, version: Number(version) };
    }
    if (version === "latest") {
        return { id, latest: true };
    }
    return { id, versionLabel: version };
}

/**
 * Prints each event of a request as it arrives and stops at the first terminal event.
 * Returns true if the request finished with a response, false if it failed.
 */
async function streamEvents(client: PartiteAiClient, conversationId: string, requestId: string): Promise<boolean> {
    const events = await client.conversations.streamRequestEvents({ conversationId, requestId });

    // Returning from inside the for-await loop closes the stream, so we never wait for the
    // server to end the connection.
    for await (const event of events) {
        switch (event.type) {
            case "started":
                // The first event of every stream; it names the conversation and the request.
                break;
            case "thinking":
                console.log(`[thinking] ${event.data}`);
                break;
            case "message":
                console.log(`[message] ${event.data}`);
                break;
            case "task_response":
                console.log(`[task_response] ${JSON.stringify(event.data)}`);
                break;
            case "response":
                console.log(`[response] ${JSON.stringify(event.data)}`);
                return true;
            case "error":
                console.log(`[error] ${event.data}`);
                return false;
            case "cancelled":
                console.log(`[cancelled] ${event.data}`);
                return false;
            case "server_error":
                console.log(`[server_error] ${event.error}`);
                return false;
            case "task":
                // Completing tasks (e.g. answering a question) is done with
                // client.conversations.completeTask(...).
                console.log(`[task] ${JSON.stringify(event.data)}`);
                console.log("request needs a task completed, which this example does not handle");
                return false;
        }
    }

    console.error("event stream ended before the request finished");
    return false;
}

async function main(args: string[]): Promise<number> {
    // 1. Parse the command line. --attach may appear anywhere and may be repeated.
    let positionals: string[];
    let attachPaths: string[];
    try {
        const parsed = parseArgs({
            args,
            options: { attach: { type: "string", multiple: true } },
            allowPositionals: true,
        });
        positionals = parsed.positionals;
        attachPaths = parsed.values.attach ?? [];
    } catch (err) {
        console.error(err instanceof Error ? err.message : String(err));
        console.error(USAGE);
        return 2;
    }
    if (positionals.length < 3 || positionals.length > 4) {
        console.error(USAGE);
        return 2;
    }
    if (attachPaths.length > 0 && positionals.length < 4) {
        // The follow-up request carries no attachments, and attachment:// references only
        // resolve against files sent in the same request, so the initial input can't be reused.
        console.error(
            "<follow-up-input-json> is required with --attach: attachment:// references only resolve " +
                "against files in the same request, so the initial input can't be reused for the follow-up",
        );
        console.error(USAGE);
        return 2;
    }
    const [meshText, intent, inputText, followUpText = inputText] = positionals;
    const mesh = parseMesh(meshText);
    if (mesh === undefined) {
        console.error(`invalid mesh: ${meshText} (expected <mesh-id>@<version>, e.g. my-mesh@3, my-mesh@latest or my-mesh@prod)`);
        console.error(USAGE);
        return 2;
    }
    const input = parseJsonObject(inputText);
    const followUpInput = parseJsonObject(followUpText);
    if (input === undefined || followUpInput === undefined) {
        console.error("input arguments must be JSON objects");
        console.error(USAGE);
        return 2;
    }

    // Check every attachment before sending anything.
    const attachments: Attachment[] = [];
    for (const path of attachPaths) {
        const attachment = await inspectAttachment(path);
        if (attachment === undefined) {
            console.error(`cannot read attachment: ${path} is not a readable file`);
            console.error(USAGE);
            return 2;
        }
        attachments.push(attachment);
    }

    // 2. Create a client. The API key is read from PARTITE_API_KEY automatically; you can also
    // pass it as `apiKey`.
    const client = new PartiteAiClient({ baseUrl: process.env.PARTITE_BASE_URL });

    try {
        // 3. Create a conversation on the mesh version, starting it with an initial request. Each
        // attachment is sent as one part of the multipart `attachments` field; the input can
        // refer to it as `attachment://<filename>`.
        for (const attachment of attachments) {
            console.log(`attachment: ${attachment.filename} (${attachment.size} bytes)`);
        }
        const created = await client.conversations.createConversation({
            params: { mesh, intent, input },
            attachments: await Promise.all(attachments.map(toUploadable)),
        });
        console.log(`conversation: ${created.id}`);
        // A conversation created with an input always has the request that input started.
        if (created.request === undefined) {
            console.error("the conversation was created without a request");
            return 1;
        }
        console.log(`request: ${created.request.id}`);

        // 4. Stream the events of the initial request.
        // 5. Don't send the follow-up if the first request failed.
        if (!(await streamEvents(client, created.id, created.request.id))) {
            return 1;
        }

        // 6. Send a follow-up message to the same conversation, which starts another request.
        const followUp = await client.conversations.createRequest({
            conversationId: created.id,
            params: { intent, input: followUpInput },
        });
        console.log(`request: ${followUp.id}`);

        // 7. Stream the events of the follow-up request.
        return (await streamEvents(client, created.id, followUp.id)) ? 0 : 1;
    } catch (err) {
        // API errors (e.g. PartiteAi.BadRequestError) carry the HTTP status and response body,
        // an RFC 9457 problem document.
        if (err instanceof PartiteAiError) {
            console.error(`API error (status ${err.statusCode ?? "n/a"}): ${JSON.stringify(err.body ?? err.message)}`);
        } else {
            console.error(`error: ${err instanceof Error ? err.message : String(err)}`);
        }
        return 1;
    }
}

process.exitCode = await main(process.argv.slice(2));
