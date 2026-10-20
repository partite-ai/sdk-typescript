//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * The tool a call is for.
 */
export interface ApprovalTool {
    /** The tool's name, as the agent sees it. */
    name: string;
    source: PartiteAi.ApprovalToolSource;
    /** What only a memory tool has, set only when `source.kind` is `memory`. */
    memory?: PartiteAi.ApprovalToolMemory;
}
