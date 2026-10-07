//  This file was auto-generated from our API Definition.

/**
 * @example
 *     {
 *         conversationId: "conversation_id",
 *         requestId: "request_id",
 *         taskId: "task_id",
 *         body: {
 *             "key": "value"
 *         }
 *     }
 */
export interface CompleteTaskRequest {
    /** The ID of an existing conversation */
    conversationId: string;
    /** The ID of an existing request */
    requestId: string;
    /** The ID of the task to complete */
    taskId: string;
    /** An object conforming to the task's `output_schema`. */
    body: Record<string, unknown>;
}
