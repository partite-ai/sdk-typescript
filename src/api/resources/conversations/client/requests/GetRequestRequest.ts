//  This file was auto-generated from our API Definition.

/**
 * @example
 *     {
 *         conversationId: "extid=thread-42",
 *         requestId: "request_id"
 *     }
 */
export interface GetRequestRequest {
    /** A conversation ID, or `extid=` followed by the percent-encoded external ID. */
    conversationId: string;
    /** The ID of a request of the conversation. */
    requestId: string;
    /** Seconds to hold the answer until the request leaves `running`. A wait longer than 50 seconds is shortened to 50. */
    wait?: number;
}
