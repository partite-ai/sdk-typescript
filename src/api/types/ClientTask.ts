//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

export interface ClientTask {
    /** The client task definition the task came from, such as `ask_question`. */
    name: string;
    /** What the user needs to do the task. It matches the client task definition's input schema. */
    input: Record<string, unknown>;
    /** Ways a client can present the task, such as a UI form. */
    presentations?: PartiteAi.Presentation[];
}
