//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { RequestOptions } from "./RequestOptions.js";

export const CreateRequestWithAttachmentsRequest: core.serialization.ObjectSchema<
    serializers.CreateRequestWithAttachmentsRequest.Raw,
    PartiteAi.CreateRequestWithAttachmentsRequest
> = core.serialization.object({
    inputMessage: core.serialization.property(
        "input_message",
        core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    ),
    requestOptions: core.serialization.property("request_options", RequestOptions.optional()),
    attachments: core.serialization.list(core.serialization.string()).optional(),
});

export declare namespace CreateRequestWithAttachmentsRequest {
    export interface Raw {
        input_message: Record<string, unknown>;
        request_options?: RequestOptions.Raw | null;
        attachments?: string[] | null;
    }
}
