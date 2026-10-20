//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ApprovalToolSourceKind } from "./ApprovalToolSourceKind.js";

export const ApprovalToolSource: core.serialization.ObjectSchema<
    serializers.ApprovalToolSource.Raw,
    PartiteAi.ApprovalToolSource
> = core.serialization.object({
    kind: ApprovalToolSourceKind,
    id: core.serialization.string().optional(),
    name: core.serialization.string().optional(),
});

export declare namespace ApprovalToolSource {
    export interface Raw {
        kind: ApprovalToolSourceKind.Raw;
        id?: string | null;
        name?: string | null;
    }
}
