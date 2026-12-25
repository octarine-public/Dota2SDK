// AUTO-GENERATED - do not edit.
declare class snapfire_spit_creep extends Ability {
	public GetBaseSpeedForLevel(level: number): number
	/** The unit spat out strikes as a glob of Mortimer Kisses does: its `damage_per_impact`; none without it. */
	public GetBaseDamageForLevel(_level: number): number
	/**
	 * The lob's flight: it climbs `min_height_above_lowest` for each second squared of the travel time
	 * of its distance (`min_lob_travel_time` to `max_lob_travel_time` at the cast range), at least
	 * `min_height_above_highest` over the higher end, and falls at `max_acceleration` for the shortest
	 * lob to `min_acceleration` for the longest.
	 */
	public GetTravelTime(from: Vector3, to: Vector3): number
	/**
	 * A circle, not a line: the unit is lobbed to the point it was spat at and strikes and stuns
	 * around it there.
	 */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
