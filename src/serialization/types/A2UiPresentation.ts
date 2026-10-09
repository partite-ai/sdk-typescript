//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { A2UiSurfaces } from "./A2UiSurfaces.js";

export const A2UiPresentation: core.serialization.ObjectSchema<
    serializers.A2UiPresentation.Raw,
    PartiteAi.A2UiPresentation
> = core.serialization.object({
    content: A2UiSurfaces,
});

export declare namespace A2UiPresentation {
    export interface Raw {
        content: A2UiSurfaces.Raw;
    }
}
