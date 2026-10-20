//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../../../api/index.js";
import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";
import { Intent } from "../../../types/Intent.js";

export const ListIntentsResponse: core.serialization.ObjectSchema<
    serializers.ListIntentsResponse.Raw,
    PartiteAi.ListIntentsResponse
> = core.serialization.object({
    intents: core.serialization.list(Intent),
});

export declare namespace ListIntentsResponse {
    export interface Raw {
        intents: Intent.Raw[];
    }
}
