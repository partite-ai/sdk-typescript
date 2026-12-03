//  This file was auto-generated from our API Definition.

/**
 * The mesh a conversation runs on, and which of its versions: exactly one of `version`, `version_label` and `latest: true`, so the latest version is never used by accident.
 */
export interface ConversationMesh {
    id: string;
    /** The mesh version's number. */
    version?: number;
    /** The label of the mesh version. */
    versionLabel?: string;
    /** Use the mesh's latest version. Must be `true` when given. */
    latest?: boolean;
}
