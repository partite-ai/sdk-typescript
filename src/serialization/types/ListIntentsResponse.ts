/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { IntentsList } from "./IntentsList.js";

export const ListIntentsResponse: core.serialization.ObjectSchema<
    serializers.ListIntentsResponse.Raw,
    PartiteAi.ListIntentsResponse
> = core.serialization.object({
    intents: IntentsList,
});

export declare namespace ListIntentsResponse {
    export interface Raw {
        intents: IntentsList.Raw;
    }
}
