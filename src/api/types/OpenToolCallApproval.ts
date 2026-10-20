//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A `tool_call_approval` task of a request.
 */
export interface OpenToolCallApproval extends PartiteAi.ToolCallApprovalData {
    /** The task's ID, which is also the ID of the `task` event that opened it. */
    id: string;
}
