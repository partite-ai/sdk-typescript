/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const IntentsListItemResponsesItem: core.serialization.ObjectSchema<
    serializers.IntentsListItemResponsesItem.Raw,
    PartiteAi.IntentsListItemResponsesItem
> = core.serialization.object({
    name: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
    schema: core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
});

export declare namespace IntentsListItemResponsesItem {
    export interface Raw {
        name?: string | null;
        description?: string | null;
        schema?: Record<string, unknown> | null;
    }
}
