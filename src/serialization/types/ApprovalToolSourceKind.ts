//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ApprovalToolSourceKind: core.serialization.Schema<
    serializers.ApprovalToolSourceKind.Raw,
    PartiteAi.ApprovalToolSourceKind
> = core.serialization.enum_(["mcp", "particle", "client_task", "resource_reader", "skill", "memory"]);

export declare namespace ApprovalToolSourceKind {
    export type Raw = "mcp" | "particle" | "client_task" | "resource_reader" | "skill" | "memory";
}
