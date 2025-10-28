/**
 * This file was auto-generated from our API Definition.
 */

/**
 * Details about the final response from the model
 */
export interface ResponseEventDetails {
    /** The ID of the response event */
    id: string;
    /** The final response from the model. The structure of this object will conform to one of the output message type schemas defined on the Intent. */
    data: Record<string, unknown>;
}
