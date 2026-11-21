// AUTO-GENERATED - do not edit.
/**
 * A `path_corner` of the map, read from the map's data as its layer loads; the server sends no
 * such entity. The corners lane creeps walk link one to the next ({@link TargetPath}) from a
 * `LaneCreepSpawner` on.
 */
declare class CreepPathCorner extends Entity {
	/** Where the corner stands: its position in the map's data, set down on the ground. */
	public OriginPosition: Vector3
	/** The lane creep spawner whose path the corner is on; `undefined` while it is not known. */
	public Spawner: Nullable<LaneCreepSpawner>
	/** The corners whose {@link TargetPath} is this one. */
	public Referencing: Set<CreepPathCorner>
	/** The next corner of the path; `undefined` at its end and while that corner is not loaded. */
	public TargetPath: Nullable<CreepPathCorner>
	/** The corner's own name in the map's data, the one the corner before it names as its next. */
	public SelfTargetName: string
	/** The name of the next corner in the map's data; `undefined` when the map gives none. */
	public TargetName: Nullable<string>
	/** Always true. */
	public get IsAlive(): boolean
	/** Setting it does nothing and it reads `undefined`: the corner is not in the game to glow. */
	public set CustomGlowColor(_: Nullable<Color>)
	/** Setting it does nothing and it reads `undefined`: the corner is not in the game to tint. */
	public set CustomDrawColor(_: Nullable<[Color, RenderMode]>)
}
