/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../index.js";

export interface GetTaskResponse {
    taskId: string;
    /** Details about the task the user must perform to continue processing the request */
    data: PartiteAi.GetTaskResponseData;
}
