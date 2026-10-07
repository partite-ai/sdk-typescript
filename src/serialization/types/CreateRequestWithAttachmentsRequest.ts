//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { RequestCreateOptions } from "./RequestCreateOptions.js";

export const CreateRequestWithAttachmentsRequest: core.serialization.ObjectSchema<
    serializers.CreateRequestWithAttachmentsRequest.Raw,
    PartiteAi.CreateRequestWithAttachmentsRequest
> = core.serialization.object({
    inputMessage: core.serialization.property(
        "input_message",
        core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    ),
    requestOptions: core.serialization.property("request_options", RequestCreateOptions.optional()),
    attachments: core.serialization.list(core.serialization.string()).optional(),
});

export declare namespace CreateRequestWithAttachmentsRequest {
    export interface Raw {
        input_message: Record<string, unknown>;
        request_options?: RequestCreateOptions.Raw | null;
        attachments?: string[] | null;
    }
}
