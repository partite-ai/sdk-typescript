//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Where a tool comes from. `id` and `name` are those of the MCP connection, installed particle or memory interaction profile the tool comes from, and are left out when there is none.
 */
export interface ApprovalToolSource {
    kind: PartiteAi.ApprovalToolSourceKind;
    id?: string;
    name?: string;
}
