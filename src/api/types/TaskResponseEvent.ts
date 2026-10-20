//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A task was answered.
 */
export interface TaskResponseEvent {
    id: string;
    /** The task's response, or the string `cancelled` when the task was cancelled. */
    data: PartiteAi.TaskResponseEventData;
    /** The ID of the task answered. */
    inReplyTo: string;
}
