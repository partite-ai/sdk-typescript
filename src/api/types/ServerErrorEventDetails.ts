//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Details about an error that occurred during request processing
 */
export interface ServerErrorEventDetails {
    type: PartiteAi.ServerErrorEventDetailsType;
    /** A description of the error that occurred. */
    error: string;
}
