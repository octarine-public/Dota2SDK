// AUTO-GENERATED - do not edit.
/**
 * One entry of `TeamData.KnownCampStacks`: a neutral camp and how many times the team knows it to
 * be stacked. The getters read the server's latest values for the entry.
 */
declare class NeutralCampStacks {
	/** The entry's networked fields, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/** Handle of the camp's `NeutralSpawner`. */
	public get Spawner(): number
	/** The waves standing in the camp over its first one; 0 for a camp that is not stacked. */
	public get Count(): number
}
