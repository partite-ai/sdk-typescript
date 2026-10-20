//  This file was auto-generated from our API Definition.

/** What the memory tool does. */
export const ApprovalToolMemoryOperation = {
    Query: "query",
    Write: "write",
    Expand: "expand",
} as const;
export type ApprovalToolMemoryOperation =
    (typeof ApprovalToolMemoryOperation)[keyof typeof ApprovalToolMemoryOperation];
