//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * The response submitted to complete the task. An object conforming to the `output_schema` of the task event referenced by `in_reply_to` (e.g. `{"answer": "..."}` for the built-in `ask_question` task), or the string `"cancelled"` when the user cancelled the task. A cancelled task returns an error to the agent, and the request goes on.
 */
export type TaskResponseEventDetailsData = Record<string, unknown> | PartiteAi.TaskResponseEventDetailsDataOne;
