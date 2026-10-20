//  This file was auto-generated from our API Definition.

import type * as core from "../../../../../core/index.js";

/**
 * @example
 *     {
 *         conversationId: "extid=thread-42"
 *     }
 */
export interface AddResourcesRequest {
    /** A conversation ID, or `extid=` followed by the percent-encoded external ID. */
    conversationId: string;
    files?: core.file.Uploadable[] | undefined;
}
