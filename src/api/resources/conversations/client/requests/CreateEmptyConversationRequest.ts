/**
 * This file was auto-generated from our API Definition.
 */

/**
 * @example
 *     {
 *         meshId: "mesh_id",
 *         versionOrdinal: 1,
 *         versionLabel: "version_label"
 *     }
 */
export interface CreateEmptyConversationRequest {
    /** The ID of the Mesh for which to create a conversation */
    meshId: string;
    /** The version number of a mesh version for which to create the conversation */
    versionOrdinal?: number;
    /** The version label of a mesh version for which to create the conversation */
    versionLabel?: string;
}
