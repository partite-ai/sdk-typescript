/**
 * This file was auto-generated from our API Definition.
 */

import type * as PartiteAi from "../../api/index.js";
import * as core from "../../core/index.js";
import type * as serializers from "../index.js";
import { IntentsListItem } from "./IntentsListItem.js";

export const IntentsList: core.serialization.Schema<serializers.IntentsList.Raw, PartiteAi.IntentsList> =
    core.serialization.list(IntentsListItem);

export declare namespace IntentsList {
    export type Raw = IntentsListItem.Raw[];
}
