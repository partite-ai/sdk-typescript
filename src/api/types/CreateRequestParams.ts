//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

export interface CreateRequestParams {
    /** The intent the message is for. Required when the mesh has more than one. */
    intent?: string;
    /** The message. It matches the intent's input schema. */
    input: Record<string, unknown>;
    /** Tags of this request, alongside the conversation's. */
    tags?: PartiteAi.Tag[];
}
