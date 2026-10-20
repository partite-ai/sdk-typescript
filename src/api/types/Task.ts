//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Something the user must do for the request to go on.
 */
export type Task = PartiteAi.Task.ClientTask | PartiteAi.Task.ToolCallApproval;

export namespace Task {
    export interface ClientTask extends PartiteAi.OpenClientTask {
        kind: "client_task";
    }

    export interface ToolCallApproval extends PartiteAi.OpenToolCallApproval {
        kind: "tool_call_approval";
    }
}
