//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ToolCallApproval } from "./ToolCallApproval.js";

export const ToolCallApprovalData: core.serialization.ObjectSchema<
    serializers.ToolCallApprovalData.Raw,
    PartiteAi.ToolCallApprovalData
> = core.serialization.object({
    responseSchema: core.serialization.property(
        "response_schema",
        core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    ),
    toolCallApproval: core.serialization.property("tool_call_approval", ToolCallApproval),
});

export declare namespace ToolCallApprovalData {
    export interface Raw {
        response_schema: Record<string, unknown>;
        tool_call_approval: ToolCallApproval.Raw;
    }
}
