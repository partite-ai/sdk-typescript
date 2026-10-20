//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ApprovalToolMemory } from "./ApprovalToolMemory.js";
import { ApprovalToolSource } from "./ApprovalToolSource.js";

export const ApprovalTool: core.serialization.ObjectSchema<serializers.ApprovalTool.Raw, PartiteAi.ApprovalTool> =
    core.serialization.object({
        name: core.serialization.string(),
        source: ApprovalToolSource,
        memory: ApprovalToolMemory.optional(),
    });

export declare namespace ApprovalTool {
    export interface Raw {
        name: string;
        source: ApprovalToolSource.Raw;
        memory?: ApprovalToolMemory.Raw | null;
    }
}
