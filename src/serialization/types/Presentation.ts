//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { A2UiPresentation } from "./A2UiPresentation.js";

export const Presentation: core.serialization.Schema<serializers.Presentation.Raw, PartiteAi.Presentation> =
    core.serialization
        .union("type", {
            a2ui: A2UiPresentation,
        })
        .transform<PartiteAi.Presentation>({
            transform: (value) => value,
            untransform: (value) => value,
        });

export declare namespace Presentation {
    export type Raw = Presentation.A2Ui;

    export interface A2Ui extends A2UiPresentation.Raw {
        type: "a2ui";
    }
}
