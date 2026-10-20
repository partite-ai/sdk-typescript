//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A problem document for an action a boundary refused.
 */
export interface BoundaryProblem extends PartiteAi.Problem {
    /** The ID an admin looks the decision up by. */
    decisionId: string;
    /** The boundary that refused. Left out for a caller through an access point. */
    boundary?: string;
    /** The rule that refused. Left out for a caller through an access point. */
    rule?: string;
}
