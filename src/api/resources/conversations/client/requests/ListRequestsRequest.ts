//  This file was auto-generated from our API Definition.

/**
 * @example
 *     {
 *         conversationId: "extid=thread-42"
 *     }
 */
export interface ListRequestsRequest {
    /** A conversation ID, or `extid=` followed by the percent-encoded external ID. */
    conversationId: string;
    /** How many requests the page holds. */
    limit?: number;
    /** A request ID. The page starts with the request after it. */
    after?: string;
}
