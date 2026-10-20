//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { ClientTask } from "./ClientTask.js";

export const ClientTaskData: core.serialization.ObjectSchema<serializers.ClientTaskData.Raw, PartiteAi.ClientTaskData> =
    core.serialization.object({
        responseSchema: core.serialization.property(
            "response_schema",
            core.serialization.record(core.serialization.string(), core.serialization.unknown()),
        ),
        clientTask: core.serialization.property("client_task", ClientTask),
    });

export declare namespace ClientTaskData {
    export interface Raw {
        response_schema: Record<string, unknown>;
        client_task: ClientTask.Raw;
    }
}
