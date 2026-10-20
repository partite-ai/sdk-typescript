//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

export interface Intent {
    name: string;
    description?: string;
    /** The JSON Schema of the intent's input. */
    schema: Record<string, unknown>;
    responses: PartiteAi.IntentResponsesItem[];
}
