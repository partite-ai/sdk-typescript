/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../../../api/index.js";
import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";

export const GetConversationRequestsResponseRequestsItemStatus: core.serialization.Schema<
    serializers.GetConversationRequestsResponseRequestsItemStatus.Raw,
    PartiteAi.GetConversationRequestsResponseRequestsItemStatus
> = core.serialization.enum_(["active", "cancelled", "complete"]);

export declare namespace GetConversationRequestsResponseRequestsItemStatus {
    export type Raw = "active" | "cancelled" | "complete";
}
