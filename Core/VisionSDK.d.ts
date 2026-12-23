// AUTO-GENERATED - do not edit.
/** A spot the map reveals to one team for good (`ent_fow_revealer`). */
interface IRevealer {
	/** The team the spot is revealed to. */
	readonly Team: Team
	/** Where the spot is. */
	readonly Position: Vector3
	/** How far around `Position` the team sees, in world units; the terrain still blocks it. */
	readonly Range: number
}
/**
 * The fog of war of either team. Ours is the game's own (`IsPointVisible`). The enemy's is worked
 * out from the spots the map reveals to them and from their units whose place we know: those we
 * see now and, where we last saw them, those that cannot move, the watchers they hold
 * (`Lantern.HolderTeam`) among them. Each sees as far as its day or night vision range and the
 * terrain (`Terrain`) let it. Keeps `Unit.IsInEnemySight` of the local team's units, emitting
 * `UnitTeamVisibilityChanged` when it changes.
 * @example
 * if (VisionSDK.EnemySees(spot)) {
 * 	return
 * }
 */
interface CVision {
	/** The line of sight the game draws its fog by. */
	readonly Terrain: TerrainSight
	/** The team the local player fights against; `Team.None` for a spectator. */
	get EnemyTeam(): Team
	/**
	 * Whether `viewer` sees `point` now: alive, within its vision range for the time of day, in
	 * its line of sight or with flying vision.
	 */
	Sees(viewer: Unit, point: Vector2 | Vector3): boolean
	/**
	 * The viewers of `team` whose place we know: alive units of the team with any vision, seen
	 * now or never moving, and the watchers it holds. Gathered once per game time.
	 */
	Viewers(team: Team): readonly Unit[]
	/**
	 * The first viewer of `team` we know of that sees `point`; none for a point only a spot the
	 * map reveals to the team shows them.
	 */
	ViewerOf(team: Team, point: Vector2 | Vector3): Nullable<Unit>
	/** Whether a viewer of `team` we know of, or a spot the map reveals to it, sees `point`. */
	TeamSees(team: Team, point: Vector2 | Vector3): boolean
	/**
	 * Whether a viewer of the enemy team we know of sees `point`: what a unit of ours standing
	 * there would show them, unless it is invisible to them.
	 * @example
	 * const safe = spots.filter(spot => !VisionSDK.EnemySees(spot))
	 */
	EnemySees(point: Vector2 | Vector3): boolean
	/**
	 * Whether our team sees `point` now, by the game's own fog of war: whether a tile of the fog
	 * within `radius` of it is lit, the tile under it alone for a `radius` of 1 or less. Only X
	 * and Y count; `false` before the map has loaded.
	 * @example
	 * if (!VisionSDK.IsPointVisible(creep.Position)) {
	 * 	return
	 * }
	 */
	IsPointVisible(point: Vector3, radius?: number): boolean
	/** The spots the map reveals to a team for good, read from the map once it loads. */
	Revealers(): readonly IRevealer[]
}
/** The fog of war of either team, ours as the game draws it and the enemy's as worked out. */
declare const VisionSDK: CVision
