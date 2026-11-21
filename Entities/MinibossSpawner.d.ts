// AUTO-GENERATED - do not edit.
/**
 * The Tormentor's spawner. It stands at whichever of the map's two Tormentor spots the game rules
 * name ({@link LocationType}), and counts as alive while the rules say the Tormentor is.
 */
declare class MinibossSpawner extends Entity {
	/**
	 * The top Tormentor spot: where the map's `MinibossLocation2` stands, or the spawner's own
	 * position while there is none.
	 */
	public get TOPLocation(): Vector3
	/**
	 * The bottom Tormentor spot: where the map's `MinibossLocation1` stands, or the spawner's own
	 * position while there is none.
	 */
	public get BOTLocation(): Vector3
	/** Ignored: setting it changes nothing, and it reads `undefined`. */
	public set CustomGlowColor(_: Nullable<Color>)
	/** Ignored: setting it changes nothing, and it reads `undefined`. */
	public set CustomDrawColor(_: Nullable<[Color, RenderMode]>)
	/**
	 * Whether the Tormentor is alive ({@link IsAliveTormentor}) or the spawner's own
	 * {@link LifeState} is `LIFE_ALIVE` or `LIFE_RESPAWNING`.
	 */
	public get IsAlive(): boolean
	/**
	 * The spot the game rules put the Tormentor at (`GameRules.TormentorLocation`);
	 * `TORMENTOR_LOCATION_TOP` while there are no game rules.
	 */
	public get LocationType(): ETormentorLocation
	/**
	 * Whether the game rules give the Tormentor's phase as `TORMENTOR_SPAWN_PHASE_ALIVE`; false
	 * while there are no game rules.
	 */
	public get IsAliveTormentor(): boolean
	/** {@link TOPLocation} or {@link BOTLocation}, as {@link LocationType} says. */
	public get Position(): Vector3
}
