//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const IntentResponsesItem: core.serialization.ObjectSchema<
    serializers.IntentResponsesItem.Raw,
    PartiteAi.IntentResponsesItem
> = core.serialization.object({
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
    schema: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
});

export declare namespace IntentResponsesItem {
    export interface Raw {
        name: string;
        description?: string | null;
        schema: Record<string, unknown>;
    }
}
