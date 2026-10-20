//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A task an agent sent with one of its client task definitions, such as a question for the user.
 */
export interface ClientTaskData {
    /** The JSON Schema of the response that completes the task. It is the client task definition's output schema. */
    responseSchema: Record<string, unknown>;
    clientTask: PartiteAi.ClientTask;
}
