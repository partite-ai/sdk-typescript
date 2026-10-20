//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ToolCallApprovalResponse: core.serialization.ObjectSchema<
    serializers.ToolCallApprovalResponse.Raw,
    PartiteAi.ToolCallApprovalResponse
> = core.serialization.object({
    approved: core.serialization.boolean(),
    comment: core.serialization.string().optional(),
});

export declare namespace ToolCallApprovalResponse {
    export interface Raw {
        approved: boolean;
        comment?: string | null;
    }
}
