// AUTO-GENERATED - do not edit.
/** Where a position lies on the Dota map: its area and side, the river, the lane creep paths. */
declare namespace DotaMap {
	/** Whether the ground at `pos`, by x and y alone, lies under water; false before the map loads. */
	function IsRiver(pos: Vector3 | Vector2): boolean
	/**
	 * The team of the building nearest to `corner` on x and y, of every building the SDK knows;
	 * `Team.None` while it knows none.
	 */
	function GetPathCornerNearestTeam(corner: CreepPathCorner): Team
	/**
	 * Whether `pos`, by x and y, is in the base of `team`: within 4500 of its fountain, as
	 * `GetMapArea` says - on a map smaller than the match's, the hero demo's, a base as much smaller.
	 * @example
	 * const isHome = DotaMap.IsInBase(hero.Position, hero.Team)
	 */
	function IsInBase(pos: Vector3 | Vector2, team: Team): boolean
	/**
	 * The area of the map `pos` is in, by x and y, and whose side it is: `Base` within 4500 of a
	 * fountain, its team's, unless `ignoreBases`; under water, the river by the nearest lane, and
	 * `Team.Neutral`; within 1550 of the nearest lane creep path corner, that lane; else a jungle by
	 * the two nearest lanes. A lane or jungle takes the team of the building nearest that corner.
	 * `Unknown` and `Team.None` while no lane path is loaded; `RoshanPit` never comes back.
	 */
	function GetMapArea(pos: Vector3 | Vector2, ignoreBases?: boolean): [MapArea, Team]
	/**
	 * The path corner a lane creep of `team` at `position` walks to next. Of `team`'s corners (on
	 * `lane` unless `Unknown`), takes the one nearest on x and y: that corner while `position` lies
	 * on the leg into it or it ends the path, the one after it while `position` lies on the leg out
	 * or it starts the path. `undefined` when `team` has no corner loaded.
	 */
	function GetCreepCurrentTarget(position: Vector3 | Vector2, team: Team, lane?: MapArea): Nullable<CreepPathCorner>
}
