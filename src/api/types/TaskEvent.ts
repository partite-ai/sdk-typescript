//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A task opened. Its data is the task without its ID; the event's ID is the task's.
 */
export interface TaskEvent {
    id: string;
    data: PartiteAi.TaskData;
}
