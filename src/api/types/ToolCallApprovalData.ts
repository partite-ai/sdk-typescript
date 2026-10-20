//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A tool call the agent wants to make, held until the user approves it. The `response_schema` is always that of `ToolCallApprovalResponse`.
 */
export interface ToolCallApprovalData {
    /** The JSON Schema of `ToolCallApprovalResponse`. */
    responseSchema: Record<string, unknown>;
    toolCallApproval: PartiteAi.ToolCallApproval;
}
