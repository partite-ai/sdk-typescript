//  This file was auto-generated from our API Definition.

/**
 * @example
 *     {
 *         conversationId: "conversation_id",
 *         requestId: "request_id"
 *     }
 */
export interface GetRequestResponseRequest {
    /** The ID of an existing conversation */
    conversationId: string;
    /** The ID of an existing request */
    requestId: string;
    /** How long to wait, in milliseconds, before answering 504. Defaults to 30000. A longer wait is shortened to 50000, so a proxy in front never sees a silent connection for a minute. */
    waitMs?: number;
}
