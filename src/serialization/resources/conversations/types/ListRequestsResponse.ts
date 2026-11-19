//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../../../api/index.js";
import * as core from "../../../../core/index.js";
import type * as serializers from "../../../index.js";
import { Request } from "../../../types/Request.js";

export const ListRequestsResponse: core.serialization.ObjectSchema<
    serializers.ListRequestsResponse.Raw,
    PartiteAi.ListRequestsResponse
> = core.serialization.object({
    requests: core.serialization.list(Request),
    next: core.serialization.string().optional(),
});

export declare namespace ListRequestsResponse {
    export interface Raw {
        requests: Request.Raw[];
        next?: string | null;
    }
}
