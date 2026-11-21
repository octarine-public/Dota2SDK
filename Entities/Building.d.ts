// AUTO-GENERATED - do not edit.
/**
 * A structure of the map: a tower, barracks, the Ancient, a filler, a shop, a fountain, an outpost,
 * a watcher and the like. Its `IsBuilding` is true.
 */
declare class Building extends Unit {
	public readonly Index: number
	/**
	 * Id of the player who owns the building when it is a hero statue ({@link IsHeroStatue}); -1
	 * until the server sends one.
	 */
	public readonly HeroStatueOwnerPlayerID: number
	/** Whether the server marks the building as a hero statue. */
	public readonly IsHeroStatue: boolean
	/** Whether the building is a filler, one of the small structures of a base (`Filler`). */
	public IsFiller: boolean
	/** Whether the building is a watcher, one of the map's lanterns (`Lantern`). */
	public IsWatcher: boolean
	/** True for an instance of `Barrack`; false for every other building. */
	public IsBarrack: boolean
	/** 64, whatever the model; some kinds of building answer a fixed radius of their own. */
	public get RingRadius(): number
}
