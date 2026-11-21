// AUTO-GENERATED - do not edit.
/**
 * One entry of `TeamData.WorldTreeModelReplacements`: a tree of the map and the model the server
 * gives it instead. The getters read the server's latest values for the entry.
 */
interface TreeModelReplacement {
	/** The entry's networked fields, which the getters read. */
	readonly properties: EntityPropertiesNode
	/** The binary object id the server names the tree by. */
	get BinaryObjectID(): number
	/** The model the tree takes instead, as the server names it. */
	get Model(): string
}
