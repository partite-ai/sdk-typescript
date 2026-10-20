//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { IntentResponsesItem } from "./IntentResponsesItem.js";

export const Intent: core.serialization.ObjectSchema<serializers.Intent.Raw, PartiteAi.Intent> =
    core.serialization.object({
        name: core.serialization.string(),
        description: core.serialization.string().optional(),
        schema: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
        responses: core.serialization.list(IntentResponsesItem),
    });

export declare namespace Intent {
    export interface Raw {
        name: string;
        description?: string | null;
        schema: Record<string, unknown>;
        responses: IntentResponsesItem.Raw[];
    }
}
