//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Presentation } from "./Presentation.js";

export const ClientTask: core.serialization.ObjectSchema<serializers.ClientTask.Raw, PartiteAi.ClientTask> =
    core.serialization.object({
        name: core.serialization.string(),
        input: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
        presentations: core.serialization.list(Presentation).optional(),
    });

export declare namespace ClientTask {
    export interface Raw {
        name: string;
        input: Record<string, unknown>;
        presentations?: Presentation.Raw[] | null;
    }
}
