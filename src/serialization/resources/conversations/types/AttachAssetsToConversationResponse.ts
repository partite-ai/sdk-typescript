/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../../../api/index.js";
import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";
import { AttachmentInfo } from "../../../types/AttachmentInfo.js";

export const AttachAssetsToConversationResponse: core.serialization.ObjectSchema<
    serializers.AttachAssetsToConversationResponse.Raw,
    PartiteAi.AttachAssetsToConversationResponse
> = core.serialization.object({
    attachments: core.serialization.list(AttachmentInfo),
});

export declare namespace AttachAssetsToConversationResponse {
    export interface Raw {
        attachments: AttachmentInfo.Raw[];
    }
}
