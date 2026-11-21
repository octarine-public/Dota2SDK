// AUTO-GENERATED - do not edit.
/**
 * A spawn point of the map. The SDK takes heroes' start and respawn positions from those of each
 * team (`InfoPlayerStartGoodGuys`, `InfoPlayerStartBadGuys`); the Roshan and Tormentor locations
 * are points of this kind too.
 */
declare class InfoPlayerStartDota extends Entity {
	/** The team of the point: Dire when the entity's name is `Spawner_bad`, Radiant otherwise. */
	public get SpawnerTeam(): Team
}
