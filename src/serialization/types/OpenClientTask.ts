//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ClientTaskData } from "./ClientTaskData.js";

export const OpenClientTask: core.serialization.ObjectSchema<serializers.OpenClientTask.Raw, PartiteAi.OpenClientTask> =
    core.serialization
        .object({
            id: core.serialization.string(),
        })
        .extend(ClientTaskData);

export declare namespace OpenClientTask {
    export interface Raw extends ClientTaskData.Raw {
        id: string;
    }
}
