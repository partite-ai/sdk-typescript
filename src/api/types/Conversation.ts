//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A conversation and its client-facing attributes.
 */
export interface Conversation {
    conversationId: string;
    /** The client-supplied external ID, if one was set at creation. */
    externalId?: string;
    meshId: string;
    meshVersionId: string;
    /** The tags supplied when the conversation was created. Empty when none were. */
    tags: PartiteAi.Tag[];
    createdAt: Date;
    updatedAt: Date;
}
