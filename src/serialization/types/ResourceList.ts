//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { Resource } from "./Resource.js";

export const ResourceList: core.serialization.ObjectSchema<serializers.ResourceList.Raw, PartiteAi.ResourceList> =
    core.serialization.object({
        resources: core.serialization.list(Resource),
    });

export declare namespace ResourceList {
    export interface Raw {
        resources: Resource.Raw[];
    }
}
