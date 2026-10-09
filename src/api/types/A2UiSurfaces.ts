//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * The content of an `a2ui` presentation, an A2UI v0.9 surface for each state of the task. While the task is open, a client renders `open`. Once the task is completed, it renders `completed` in its place, or removes the surface if there is no `completed`. Once the task is cancelled, it removes the surface.
 */
export interface A2UiSurfaces {
    /** The catalog the components come from. */
    catalogId: string;
    /** The surface while the task is open. Its data model is the task's `input`. Every event action completes the task, with the action's context as the output. */
    open: PartiteAi.A2UiSurfaceComponents;
    /** The surface once the task is completed. Its data model is the task's output, the data of the `task_response`. It has no event actions. */
    completed?: PartiteAi.A2UiSurfaceComponents;
}
