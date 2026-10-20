//  This file was auto-generated from our API Definition.

/**
 * @example
 *     {
 *         conversationId: "extid=thread-42",
 *         requestId: "request_id",
 *         taskId: "task_id"
 *     }
 */
export interface CancelTaskRequest {
    /** A conversation ID, or `extid=` followed by the percent-encoded external ID. */
    conversationId: string;
    /** The ID of a request of the conversation. */
    requestId: string;
    /** The ID of an open task of the request. */
    taskId: string;
}
