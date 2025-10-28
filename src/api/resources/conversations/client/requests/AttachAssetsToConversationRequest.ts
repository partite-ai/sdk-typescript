/**
 * This file was auto-generated from our API Definition.
 */

import type * as core from "../../../../../core/index.js";

/**
 * @example
 *     {
 *         attachments: [fs.createReadStream("/path/to/your/file")],
 *         conversationId: "conversation_id"
 *     }
 */
export interface AttachAssetsToConversationRequest {
    /** The ID of an existing conversation */
    conversationId: string;
    /** Multiple parts, each representing a file upload including a `Content-Type` header and a `filename` attribute in the `Content-Disposition` header for the part */
    attachments: core.file.Uploadable[];
}
