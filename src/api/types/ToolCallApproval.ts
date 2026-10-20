//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

export interface ToolCallApproval {
    tool: PartiteAi.ApprovalTool;
    /** The arguments the call will be made with. */
    arguments: Record<string, unknown>;
    /** Why the call needs approval, for the user to read, when there is a reason. */
    message?: string;
    /** An ID an admin can look up to see why approval was asked for. */
    decisionId: string;
}
