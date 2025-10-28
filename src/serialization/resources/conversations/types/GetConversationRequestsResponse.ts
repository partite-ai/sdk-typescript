/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../../../api/index.js";
import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";
import { GetConversationRequestsResponseRequestsItem } from "./GetConversationRequestsResponseRequestsItem.js";

export const GetConversationRequestsResponse: core.serialization.ObjectSchema<
    serializers.GetConversationRequestsResponse.Raw,
    PartiteAi.GetConversationRequestsResponse
> = core.serialization.object({
    requests: core.serialization.list(GetConversationRequestsResponseRequestsItem),
});

export declare namespace GetConversationRequestsResponse {
    export interface Raw {
        requests: GetConversationRequestsResponseRequestsItem.Raw[];
    }
}
