//  This file was auto-generated from our API Definition.

import type * as PartiteAi from "../index.js";

/**
 * One way a client can present a task to the user. `type` says what `content` holds.
 */
export type Presentation = PartiteAi.Presentation.A2Ui;

export namespace Presentation {
    export interface A2Ui extends PartiteAi.A2UiPresentation {
        type: "a2ui";
    }
}
