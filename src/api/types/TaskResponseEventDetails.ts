//  This file was auto-generated from our API Definition.

/**
 * Details about a task the user completed
 */
export interface TaskResponseEventDetails {
    /** The ID of the task response event */
    id: string;
    /** The response submitted to complete the task. An object conforming to the `output_schema` of the task event referenced by `in_reply_to` (e.g. `{"answer": "..."}` for the built-in `ask_question` task). */
    data: Record<string, unknown>;
    /** The ID of the task event this is a response to. */
    inReplyTo: string;
}
