//  This file was auto-generated from our API Definition.

/**
 * The mesh a conversation runs on, and which of its versions: exactly one of `version`, `version_label` and `draft: true`, so the draft is never used by accident.
 */
export interface ConversationMesh {
    id: string;
    /** The mesh version's number. */
    version?: number;
    /** The label of the mesh version. */
    versionLabel?: string;
    /** Use the mesh's draft. Must be `true` when given. */
    draft?: boolean;
}
