//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * An A2UI v0.9 surface for each state of the task. While the task is open, a client renders `open`; once it is completed, `completed`, or no surface when there is none; once it is cancelled, no surface.
 */
export interface A2UiSurfaces {
    catalogId: string;
    open: PartiteAi.A2UiSurfaceComponents;
    completed?: PartiteAi.A2UiSurfaceComponents;
}
