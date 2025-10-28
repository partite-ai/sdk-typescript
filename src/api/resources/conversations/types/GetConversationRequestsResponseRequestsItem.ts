/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../../index.js";

export interface GetConversationRequestsResponseRequestsItem {
    requestId: string;
    inputMessage: Record<string, unknown>;
    status: PartiteAi.GetConversationRequestsResponseRequestsItemStatus;
    events: PartiteAi.MessageEventData[];
}
