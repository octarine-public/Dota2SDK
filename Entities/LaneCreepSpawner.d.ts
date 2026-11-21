// AUTO-GENERATED - do not edit.
/**
 * Where one team's creep waves for one lane set off, read from the map's data as its layer loads;
 * the server sends no such entity. Its creeps walk the `CreepPathCorner`s from {@link TargetPath}
 * on.
 */
declare class LaneCreepSpawner extends Entity {
	/** Where the spawner stands: its position in the map's data, set down on the ground. */
	public OriginPosition: Vector3
	/**
	 * The first corner its creeps walk to; `undefined` when the map names none or that corner is
	 * not loaded.
	 */
	public TargetPath: Nullable<CreepPathCorner>
	/** The lane its waves walk: `MapArea.Top`, `Middle` or `Bottom`. */
	public Lane: MapArea
	/** The spawner's own name in the map's data. */
	public SelfTargetName: string
	/** The name of the first corner its creeps walk to; `undefined` when the map gives none. */
	public TargetName: Nullable<string>
	/** Always true. */
	public get IsAlive(): boolean
	/** Setting it does nothing and it reads `undefined`: the spawner is not in the game to glow. */
	public set CustomGlowColor(_: Nullable<Color>)
	/** Setting it does nothing and it reads `undefined`: the spawner is not in the game to tint. */
	public set CustomDrawColor(_: Nullable<[Color, RenderMode]>)
}
