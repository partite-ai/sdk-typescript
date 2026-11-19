//  This file was auto-generated from our API Definition.

/**
 * @example
 *     {
 *         conversationId: "conversation_id",
 *         handle: "handle"
 *     }
 */
export interface GetResourceContentRequest {
    /** A conversation ID, or `extid=` followed by the percent-encoded external ID. */
    conversationId: string;
    /** The resource's handle, such as `r1`, as its reference names it. */
    handle: string;
}
