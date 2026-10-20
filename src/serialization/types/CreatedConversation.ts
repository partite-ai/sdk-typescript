//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Conversation } from "./Conversation.js";
import { Request } from "./Request.js";

export const CreatedConversation: core.serialization.ObjectSchema<
    serializers.CreatedConversation.Raw,
    PartiteAi.CreatedConversation
> = core.serialization
    .object({
        request: Request.optional(),
    })
    .extend(Conversation);

export declare namespace CreatedConversation {
    export interface Raw extends Conversation.Raw {
        request?: Request.Raw | null;
    }
}
