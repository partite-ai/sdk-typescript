//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ToolCallApprovalData } from "./ToolCallApprovalData.js";

export const OpenToolCallApproval: core.serialization.ObjectSchema<
    serializers.OpenToolCallApproval.Raw,
    PartiteAi.OpenToolCallApproval
> = core.serialization
    .object({
        id: core.serialization.string(),
    })
    .extend(ToolCallApprovalData);

export declare namespace OpenToolCallApproval {
    export interface Raw extends ToolCallApprovalData.Raw {
        id: string;
    }
}
