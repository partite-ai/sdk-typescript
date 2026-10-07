//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../../../api/index.js";
import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";
import { MessageEventData } from "../../../types/MessageEventData.js";
import { Tag } from "../../../types/Tag.js";
import { GetConversationRequestsResponseRequestsItemStatus } from "./GetConversationRequestsResponseRequestsItemStatus.js";

export const GetConversationRequestsResponseRequestsItem: core.serialization.ObjectSchema<
    serializers.GetConversationRequestsResponseRequestsItem.Raw,
    PartiteAi.GetConversationRequestsResponseRequestsItem
> = core.serialization.object({
    requestId: core.serialization.property("request_id", core.serialization.string()),
    inputMessage: core.serialization.property(
        "input_message",
        core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    ),
    status: GetConversationRequestsResponseRequestsItemStatus,
    tags: core.serialization.list(Tag),
    events: core.serialization.list(MessageEventData),
});

export declare namespace GetConversationRequestsResponseRequestsItem {
    export interface Raw {
        request_id: string;
        input_message: Record<string, unknown>;
        status: GetConversationRequestsResponseRequestsItemStatus.Raw;
        tags: Tag.Raw[];
        events: MessageEventData.Raw[];
    }
}
