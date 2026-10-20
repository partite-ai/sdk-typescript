//  This file was auto-generated from our API Definition.

export const RequestServerSentEventEvent = {
    Started: "started",
    Task: "task",
    TaskResponse: "task_response",
    Message: "message",
    Thinking: "thinking",
    Response: "response",
    RequestError: "request_error",
    Cancelled: "cancelled",
    ServerError: "server_error",
} as const;
export type RequestServerSentEventEvent =
    (typeof RequestServerSentEventEvent)[keyof typeof RequestServerSentEventEvent];
