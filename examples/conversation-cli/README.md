# conversation-cli

An example command-line program that uses `@partite-ai/sdk` to:

1. start a conversation on a version of a mesh by sending an initial message to an intent,
2. stream that request's events (thinking, messages, and the final response) as they arrive,
3. send a follow-up message in the same conversation and stream its request's events too.

```
conversation-cli <mesh-id>@<version> <intent> <input-json> [<follow-up-input-json>] [--attach <path>]...
```

`<version>` picks the mesh version to run on: a number is a version number (`my-mesh@3`),
`latest` is the mesh's latest version (`my-mesh@latest`), and anything else is a version label
(`my-mesh@prod`). A mesh ID without a version is rejected, as the API never picks the latest version by
default.

`<input-json>` and `<follow-up-input-json>` must be JSON objects matching the intent's input
schema. The follow-up defaults to `<input-json>`, except when `--attach` is used (see below).
The exit code is 0 if both requests finished with a response, 1 if a request failed or an API
call returned an error, and 2 if the arguments were invalid or an attachment can't be read.

## Attachments

`--attach <path>` (repeatable, allowed anywhere on the command line) uploads a file with the
initial request, as one part of the multipart `attachments` field. The follow-up request is sent
without attachments. The part's filename is the file's base name and its content type comes from
the file extension (`application/octet-stream` if the extension isn't recognized).

The input message refers to an attachment by its filename as `attachment://<filename>`:

```sh
node dist/index.js <mesh-id>@<version> ask '{"question":"summarize attachment://report.pdf"}' \
    '{"question":"what are the next steps?"}' --attach ./report.pdf
```

`attachment://` references only resolve against files sent in the same request. Because the
follow-up request has no attachments, the initial input can't be reused for it, so
`<follow-up-input-json>` is required whenever `--attach` is given (the program exits with
code 2 if it is missing).

## Running

Requires Node.js 20 or later. This example uses the SDK from this repository (`file:../..`), so
build the SDK first:

```sh
# from the repository root
pnpm install
pnpm build

# then build the example
cd examples/conversation-cli
npm install
npm run build
```

Then run it with your API key:

```sh
export PARTITE_API_KEY=...
# optional: point at a different server (defaults to https://api.partite.ai)
# export PARTITE_BASE_URL=...

node dist/index.js <mesh-id>@<version> ask '{"question":"hello"}' '{"question":"and again"}'
```

If you copy `index.ts` into your own project, install the published `@partite-ai/sdk` package
instead of using the `file:../..` dependency.
