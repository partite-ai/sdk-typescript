//  This file was auto-generated from our API Definition.

/** What the resource is: `file`, a file a client attached; `tool_media`, an image or audio a tool returned; `embedded`, a server resource that came with its content; `link`, a server resource known only by its URI; `read_result`, what one read of a resource returned. Every kind but `link` has content the content endpoint returns. */
export const ResourceKind = {
    File: "file",
    ToolMedia: "tool_media",
    Embedded: "embedded",
    Link: "link",
    ReadResult: "read_result",
} as const;
export type ResourceKind = (typeof ResourceKind)[keyof typeof ResourceKind];
