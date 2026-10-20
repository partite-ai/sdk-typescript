//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Name the target as `mesh` or as `route_id`, not both. A route picks its own version.
 */
export interface CreateConversationParams {
    mesh?: PartiteAi.ConversationMesh;
    routeId?: string;
    /** A client-chosen ID, 1 to 255 bytes, unique and unchangeable. Address the conversation as `extid=<external ID>`. */
    externalId?: string;
    /** Tags of the conversation. Every request carries them alongside its own. */
    tags?: PartiteAi.Tag[];
    /** A notification channel that every request output of the conversation is also written to. */
    notificationChannel?: string;
    /** `false` records no trace for any request of the conversation. Defaults to `true`. */
    tracing?: boolean;
    /** The intent of the first message. Required when the mesh has more than one. */
    intent?: string;
    /** The first message, which starts a request. It matches the intent's input schema. */
    input?: Record<string, unknown>;
}
