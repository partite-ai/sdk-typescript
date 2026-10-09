//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";

export const A2UiSurfaceComponents: core.serialization.ObjectSchema<
    serializers.A2UiSurfaceComponents.Raw,
    PartiteAi.A2UiSurfaceComponents
> = core.serialization.object({
    components: core.serialization.list(
        core.serialization.record(core.serialization.string(), core.serialization.unknown()),
    ),
});

export declare namespace A2UiSurfaceComponents {
    export interface Raw {
        components: Record<string, unknown>[];
    }
}
