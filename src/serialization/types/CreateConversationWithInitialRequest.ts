//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ConversationCreateOptions } from "./ConversationCreateOptions.js";
import { RequestCreateOptions } from "./RequestCreateOptions.js";

export const CreateConversationWithInitialRequest: core.serialization.ObjectSchema<
    serializers.CreateConversationWithInitialRequest.Raw,
    PartiteAi.CreateConversationWithInitialRequest
> = core.serialization.object({
    inputMessage: core.serialization.property(
        "input_message",
        core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    ),
    conversationOptions: core.serialization.property("conversation_options", ConversationCreateOptions.optional()),
    requestOptions: core.serialization.property("request_options", RequestCreateOptions.optional()),
    attachments: core.serialization.list(core.serialization.string()).optional(),
});

export declare namespace CreateConversationWithInitialRequest {
    export interface Raw {
        input_message: Record<string, unknown>;
        conversation_options?: ConversationCreateOptions.Raw | null;
        request_options?: RequestCreateOptions.Raw | null;
        attachments?: string[] | null;
    }
}
