// AUTO-GENERATED - do not edit.
/**
 * Rock Throw, granted by Aghanim's Shard: the rock flies to a point and strikes there within
 * `impact_radius`, then breaks into fragments that fly on for `bounce_travel_time` and strike
 * within `fragment_impact_radius` for as much. The rock and each fragment show where they land.
 */
declare class primal_beast_rock_throw extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/** Its `base_damage` plus `damage_str_pct` percent of its owner's `TotalStrength`. */
	public GetRawDamage(target: Unit): number
	/** How near Primal Beast the rock lands at least (`min_range`): thrown nearer, it flies this far. */
	public get MinRange(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** Radius each fragment of the rock strikes with at `level`: `fragment_impact_radius`. */
	public GetFragmentAOERadiusForLevel(level?: number): number
	/**
	 * Seconds the rock flies to a point `distance` away: `minTravelTime` at `clampMinDistance` or
	 * nearer, `maxTravelTime` at `rangeMax` or farther, in proportion between. By default its
	 * `min_travel_time` at `min_range` and `max_travel_time` at its cast range.
	 */
	public GetTravelTimeForDistance(distance: number, clampMinDistance?: number, rangeMax?: number, minTravelTime?: number, maxTravelTime?: number): number
	/** Its data times the rock's flight. */
	public get TimesFlight(): boolean
	/** The rock's own flight time, longer the farther it goes (`GetTravelTimeForDistance`). */
	public FlightTo(distance: number, _hull: number): number
	/**
	 * The radius a cone grows to from `startRadius` over the way from `startPos` to `endPos`, its
	 * sides `angleDeg` degrees off its middle: `startRadius` plus that distance times
	 * tan(`angleDeg`).
	 */
	public GetEndRadius(startPos: Vector3, endPos: Vector3, startRadius: number, angleDeg?: number): number
	public get AppliesUnitState(): bigint
	/** The rock's flight time grows with distance; the speed at full range is the slowest it flies. */
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * A circle, not a line: the rock flies to the point it was thrown at and stuns around it there.
	 */
	public get SkillShotType(): ESkillShotType
	/** A strong dispel takes off its stun, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
