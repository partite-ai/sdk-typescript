//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * Something the conversation holds, such as a file.
 */
export interface Resource {
    /** The value to put in an input wherever it refers to this resource. */
    reference: PartiteAi.Reference;
    /** What the resource is: `file`, a file a client attached; `tool_media`, an image or audio a tool returned; `embedded`, a server resource that came with its content; `link`, a server resource known only by its URI; `read_result`, what one read of a resource returned. Every kind but `link` has content the content endpoint returns. */
    kind: PartiteAi.ResourceKind;
    name: string;
    description: string;
    mimeType: string;
    /** Whether the resource is only for the user. The model never sees it. */
    userOnly: boolean;
    /** For a `read_result`, the resource it read. */
    of?: PartiteAi.Reference;
}
