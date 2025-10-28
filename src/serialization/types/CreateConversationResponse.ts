/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { IntentsList } from "./IntentsList.js";

export const CreateConversationResponse: core.serialization.ObjectSchema<
    serializers.CreateConversationResponse.Raw,
    PartiteAi.CreateConversationResponse
> = core.serialization.object({
    conversationId: core.serialization.property("conversation_id", core.serialization.string()),
    intents: IntentsList,
});

export declare namespace CreateConversationResponse {
    export interface Raw {
        conversation_id: string;
        intents: IntentsList.Raw;
    }
}
