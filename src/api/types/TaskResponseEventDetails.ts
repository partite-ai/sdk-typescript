/**
 * This file was auto-generated from our API Definition.
 */

/**
 * Details about a task the user completed
 */
export interface TaskResponseEventDetails {
    /** The ID of the task response event */
    id: string;
    data?: unknown;
    /** The ID of the task event this is a response to. */
    inReplyTo: string;
}
