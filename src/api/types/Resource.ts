//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Something the conversation holds, such as a file.
 */
export interface Resource {
    /** The value to put in an input wherever it refers to this resource. */
    reference: PartiteAi.Reference;
    name: string;
    description: string;
    mimeType: string;
}
