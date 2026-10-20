//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const StartedEvent: core.serialization.ObjectSchema<serializers.StartedEvent.Raw, PartiteAi.StartedEvent> =
    core.serialization.object({
        conversationId: core.serialization.property("conversation_id", core.serialization.string()),
        requestId: core.serialization.property("request_id", core.serialization.string()),
    });

export declare namespace StartedEvent {
    export interface Raw {
        conversation_id: string;
        request_id: string;
    }
}
