//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * A request and where it stands. `running` and `waiting` requests are not done: a `waiting` one waits on its open `tasks`. `completed` ones have a `response`, `failed` ones an `error`.
 */
export interface Request {
    id: string;
    status: PartiteAi.RequestStatus;
    input: Record<string, unknown>;
    tags: PartiteAi.Tag[];
    createdAt: Date;
    /** The response, when `completed`. It matches one of the intent's response schemas. */
    response?: Record<string, unknown>;
    /** The open tasks, when `waiting`. */
    tasks?: PartiteAi.Task[];
    /** Why the request failed, when `failed`. */
    error?: string;
}
