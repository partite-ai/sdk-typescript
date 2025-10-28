/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { IntentsListItemResponsesItem } from "./IntentsListItemResponsesItem.js";

export const IntentsListItem: core.serialization.ObjectSchema<
    serializers.IntentsListItem.Raw,
    PartiteAi.IntentsListItem
> = core.serialization.object({
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
    schema: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    responses: core.serialization.list(IntentsListItemResponsesItem).optional(),
});

export declare namespace IntentsListItem {
    export interface Raw {
        name: string;
        description?: string | null;
        schema: Record<string, unknown>;
        responses?: IntentsListItemResponsesItem.Raw[] | null;
    }
}
