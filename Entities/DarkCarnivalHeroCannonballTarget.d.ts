// AUTO-GENERATED - do not edit.
/**
 * A target of the Dark Carnival's hero cannonball sideshow (`DarkCarnivalHeroCannonball`). Each
 * rides its own square around the middle of the cannons at a steady speed, either way round, and
 * is gone once a landing hero hits it.
 */
declare class DarkCarnivalHeroCannonballTarget extends Entity {
	/** How tall the target stands. */
	public readonly ModelHeight: number
	/**
	 * What the target is: a life or a tome by its model, a duck by its material group (`1` golden,
	 * `3` red, any other plain).
	 */
	public get Kind(): EDarkCarnivalCannonballTarget
}
