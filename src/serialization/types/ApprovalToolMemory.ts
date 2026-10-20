//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ApprovalToolMemoryOperation } from "./ApprovalToolMemoryOperation.js";

export const ApprovalToolMemory: core.serialization.ObjectSchema<
    serializers.ApprovalToolMemory.Raw,
    PartiteAi.ApprovalToolMemory
> = core.serialization.object({
    operation: ApprovalToolMemoryOperation,
});

export declare namespace ApprovalToolMemory {
    export interface Raw {
        operation: ApprovalToolMemoryOperation.Raw;
    }
}
