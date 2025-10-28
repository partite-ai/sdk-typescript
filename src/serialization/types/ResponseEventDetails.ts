/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const ResponseEventDetails: core.serialization.ObjectSchema<
    serializers.ResponseEventDetails.Raw,
    PartiteAi.ResponseEventDetails
> = core.serialization.object({
    id: core.serialization.string(),
    data: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
});

export declare namespace ResponseEventDetails {
    export interface Raw {
        id: string;
        data: Record<string, unknown>;
    }
}
