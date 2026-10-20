//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ApprovalToolMemoryOperation: core.serialization.Schema<
    serializers.ApprovalToolMemoryOperation.Raw,
    PartiteAi.ApprovalToolMemoryOperation
> = core.serialization.enum_(["query", "write", "expand"]);

export declare namespace ApprovalToolMemoryOperation {
    export type Raw = "query" | "write" | "expand";
}
