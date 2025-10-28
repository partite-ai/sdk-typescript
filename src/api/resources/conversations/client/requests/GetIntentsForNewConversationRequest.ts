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
export interface GetIntentsForNewConversationRequest {
    /** The ID of the Mesh for which to get intents */
    meshId: string;
    /** The version number of a mesh version for which to get intents */
    versionOrdinal?: number;
    /** The version label of a mesh version for which to get intents */
    versionLabel?: string;
}
