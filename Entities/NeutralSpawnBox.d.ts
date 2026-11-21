// AUTO-GENERATED - do not edit.
/**
 * One neutral camp's box from `GameRules.NeutralSpawnBoxes`: its bounds and name as the server
 * sends them and the camp's stacking window from the game's `scripts/creep_pull_timings.txt`.
 */
declare class NeutralSpawnBox {
	/** The box's networked fields as the server sent them, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/**
	 * Where the camp's stacking window closes, in seconds into the spawn interval as
	 * `NeutralSpawnerBox.TimeLeft` counts them: the camp's `stack_end` in the game's
	 * `scripts/creep_pull_timings.txt`. -1, with an error in the console, when the file has none.
	 */
	public readonly StackEnd: number
	/**
	 * Where the camp's stacking window opens, in seconds into the spawn interval: the camp's
	 * `stack_start` in the game's `scripts/creep_pull_timings.txt`. -1, with an error in the
	 * console, when the file has none.
	 */
	public readonly StackStart: number
	/**
	 * One corner of the camp's box in world coordinates, as the server sends it;
	 * {@link MaxBounds} is the opposite one.
	 */
	public get MinBounds(): Vector3
	/** The corner of the camp's box opposite {@link MinBounds}, in world coordinates. */
	public get MaxBounds(): Vector3
	/** The middle of the box on x and y, at the ground height there; a new vector on each read. */
	public get Center(): Vector3
	/** The point the server sends as the box's origin. */
	public get SpawnBoxOrigin(): Vector3
	/** The camp type number the server sends with the box. */
	public get CampType(): number
	/** The map's name for the camp: `neutralcamp_good_1`, `neutralcamp_evil_1` and the like. */
	public get CampName(): string
	/**
	 * The side whose jungle the camp stands in, by the map's name of it: `neutralcamp_good_*`
	 * Radiant's, `neutralcamp_evil_*` Dire's - but camp 10 of each, which the map names after the
	 * other side. Known without the camp's spawner entity, which a custom game may remove.
	 * @example
	 * const ours = GameRules.NeutralSpawnBoxes.filter(box => box.Team === GameState.LocalTeam)
	 */
	public get Team(): Team
	/** Whether `vec` lies inside the box on all three axes, edges included. */
	public Includes(vec: Vector3): boolean
	/** Whether the box holds the point on the ground plane; the height of a `Vector3` is ignored. */
	public Includes2D(vec: Vector2 | Vector3): boolean
	/** `MinBounds`, `MaxBounds`, `SpawnBoxOrigin` and `CampName`: what `JSON.stringify` writes. */
	public toJSON(): any
}
