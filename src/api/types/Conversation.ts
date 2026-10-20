//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

export interface Conversation {
    id: string;
    externalId?: string;
    /** The mesh the conversation runs on, and the version it runs on. */
    mesh: PartiteAi.ConversationMeshVersion;
    tags: PartiteAi.Tag[];
    createdAt: Date;
    updatedAt: Date;
}
