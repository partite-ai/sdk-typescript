//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Details about the task the user must perform to continue processing the request
 */
export interface TaskData {
    /** Any information necessary to perform the task. Conforms to the input schema of the task definition named by `task_type`. For example, for the built-in `ask_question` task this is an object with a single `question` string property. */
    input: Record<string, unknown>;
    /** The name of the task definition that produced this task. Built-in definitions are `ask_question`, `pick_one`, `multi_select` and `confirmation`; authors may define additional task definitions with their own names. */
    taskType: string;
    /** A JSON Schema describing the object that must be submitted to complete this task. The schema is captured on the task when it is created, so it remains authoritative for this task even if the task definition is later modified or deleted. */
    outputSchema: Record<string, unknown>;
    /** How a client can present this task, such as a UI form from the task definition. Captured on the task when it is created, like `output_schema`. A client that understands none of them can still complete the task from `input` and `output_schema`. Tasks created before presentations existed do not have this property. */
    presentations?: PartiteAi.Presentation[];
}
