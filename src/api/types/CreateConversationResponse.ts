/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../index.js";

/**
 * Response returned when a conversation is created without an initial request.
 */
export interface CreateConversationResponse {
    conversationId: string;
    intents: PartiteAi.IntentsList;
}
