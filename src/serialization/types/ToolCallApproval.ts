//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ApprovalTool } from "./ApprovalTool.js";

export const ToolCallApproval: core.serialization.ObjectSchema<
    serializers.ToolCallApproval.Raw,
    PartiteAi.ToolCallApproval
> = core.serialization.object({
    tool: ApprovalTool,
    arguments: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    message: core.serialization.string().optional(),
    decisionId: core.serialization.property("decision_id", core.serialization.string()),
});

export declare namespace ToolCallApproval {
    export interface Raw {
        tool: ApprovalTool.Raw;
        arguments: Record<string, unknown>;
        message?: string | null;
        decision_id: string;
    }
}
