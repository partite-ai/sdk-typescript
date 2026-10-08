//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { MessageEventData } from "./MessageEventData.js";
import { NotificationChannelEventType } from "./NotificationChannelEventType.js";

export const NotificationChannelEvent: core.serialization.ObjectSchema<
    serializers.NotificationChannelEvent.Raw,
    PartiteAi.NotificationChannelEvent
> = core.serialization.object({
    type: NotificationChannelEventType,
    id: core.serialization.string(),
    conversationId: core.serialization.property("conversation_id", core.serialization.string()),
    conversationExternalId: core.serialization.property(
        "conversation_external_id",
        core.serialization.string().optional(),
    ),
    requestId: core.serialization.property("request_id", core.serialization.string()),
    output: MessageEventData,
});

export declare namespace NotificationChannelEvent {
    export interface Raw {
        type: NotificationChannelEventType.Raw;
        id: string;
        conversation_id: string;
        conversation_external_id?: string | null;
        request_id: string;
        output: MessageEventData.Raw;
    }
}
