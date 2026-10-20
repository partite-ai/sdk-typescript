//  This file was auto-generated from our API Definition.

/**
 * @example
 *     {
 *         conversationId: "extid=thread-42",
 *         requestId: "request_id"
 *     }
 */
export interface StreamRequestEventsRequest {
    /** A conversation ID, or `extid=` followed by the percent-encoded external ID. */
    conversationId: string;
    /** The ID of a request of the conversation. */
    requestId: string;
    /** The ID of the last event received. The stream starts after it. */
    lastEventId?: string;
}
