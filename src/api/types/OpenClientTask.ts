//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A `client_task` task of a request.
 */
export interface OpenClientTask extends PartiteAi.ClientTaskData {
    /** The task's ID, which is also the ID of the `task` event that opened it. */
    id: string;
}
