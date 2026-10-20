//  This file was auto-generated from our API Definition.

import type * as core from "../../../../../core/index.js";
import type * as PartiteAi from "../../../../index.js";

/**
 * @example
 *     {
 *         params: {}
 *     }
 */
export interface CreateConversationRequest {
    /** Seconds to hold the answer until the request leaves `running`. A wait longer than 50 seconds is shortened to 50. */
    wait?: number;
    params: PartiteAi.CreateConversationParams;
    /** Files the input refers to as `{"$ref": "attachment://<filename>"}`. */
    attachments?: core.file.Uploadable[] | undefined;
}
