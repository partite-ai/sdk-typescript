//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../../../index.js";

export interface ListRequestsResponse {
    requests: PartiteAi.Request[];
    /** Send it as `after` to get the next page. It is left out on the last page. */
    next?: string;
}
