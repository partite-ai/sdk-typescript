/**
 * This file was auto-generated from our API Definition.
 */

/**
 * Details about the task the user must perform to continue processing the request
 */
export interface GetTaskResponseData {
    /** Any information necessary to perform the task. Varies according to `task_type`. For the `ask_question` task type (the only currently supported type), will consist of an object with a single `question` property containing the question the model desires the answer for. In the future, custom task definitions will be allowed, and the object structure will conform to the schema defined in the task type. */
    input: Record<string, unknown>;
    /** Currently will be "ask_question", additional task types will be defined in the future. */
    taskType: string;
}
