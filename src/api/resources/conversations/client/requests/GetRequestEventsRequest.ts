/**
 * This file was auto-generated from our API Definition.
 */

/**
 * @example
 *     {
 *         lastEventId: "Last-Event-ID",
 *         conversationId: "conversation_id",
 *         requestId: "request_id"
 *     }
 */
export interface GetRequestEventsRequest {
    /** The ID of an existing conversation */
    conversationId: string;
    /** The ID of an existing request */
    requestId: string;
    /** The ID of the last event received. If provided, the stream will start from the next event after this ID. */
    lastEventId?: string;
}
