//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { A2UiSurfaceComponents } from "./A2UiSurfaceComponents.js";

export const A2UiSurfaces: core.serialization.ObjectSchema<serializers.A2UiSurfaces.Raw, PartiteAi.A2UiSurfaces> =
    core.serialization.object({
        catalogId: core.serialization.string(),
        open: A2UiSurfaceComponents,
        completed: A2UiSurfaceComponents.optional(),
    });

export declare namespace A2UiSurfaces {
    export interface Raw {
        catalogId: string;
        open: A2UiSurfaceComponents.Raw;
        completed?: A2UiSurfaceComponents.Raw | null;
    }
}
