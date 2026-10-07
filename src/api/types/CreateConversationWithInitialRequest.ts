//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Create a conversation with initial request and attachments.
 */
export interface CreateConversationWithInitialRequest {
    /** The input message to provide to the mesh. The structure of this object must conform to the input message type schema defined on the Intent. Within the input message, any asset references may use the syntax `attachment://<filename>` format to refer to assets attached in the same multipart/form-data body. */
    inputMessage: Record<string, unknown>;
    /** Conversation options */
    conversationOptions?: PartiteAi.ConversationCreateOptions;
    /** Request options */
    requestOptions?: PartiteAi.RequestCreateOptions;
    /** Multiple parts, each representing a file upload including a `Content-Type` header and a `filename` attribute in the `Content-Disposition` header for the part */
    attachments?: string[];
}
