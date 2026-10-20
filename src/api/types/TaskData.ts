//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * What a task holds. `kind` says what the task is, and the task's details are under the property named after it. Every kind has a `response_schema`, the JSON Schema of the response that completes the task.
 */
export type TaskData = PartiteAi.TaskData.ClientTask | PartiteAi.TaskData.ToolCallApproval;

export namespace TaskData {
    export interface ClientTask extends PartiteAi.ClientTaskData {
        kind: "client_task";
    }

    export interface ToolCallApproval extends PartiteAi.ToolCallApprovalData {
        kind: "tool_call_approval";
    }
}
