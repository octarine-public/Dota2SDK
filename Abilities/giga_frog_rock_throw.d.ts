// AUTO-GENERATED - do not edit.
/**
 * The giga frog's Rock Throw: as its cast point ends it lobs a rock at the point, no nearer than
 * `min_range`, that lands within `impact_radius` of it with `attack_damage_pct` percent of its
 * attack, stunning the units there. The game marks the spot until the rock lands. It reaches
 * `PredictionSDK.Threats` as that circle: round the unit the frog turns to while it winds the
 * throw up, then where the marker shows it, landing as the flight ends.
 */
declare class giga_frog_rock_throw extends Ability {
	/** The rock stuns the units it lands on for `stun_duration`. */
	public get AppliesUnitState(): bigint
	/** It lands as a circle on the point it is thrown at, not along the frog's facing. */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	/** Its data times the rock's flight. */
	public get TimesFlight(): boolean
	/**
	 * `min_travel_time` for a point at `min_range` or nearer, where the rock lands at the nearest,
	 * `max_travel_time` at its cast range or farther, in proportion between.
	 */
	public FlightTo(distance: number, _hull: number): number
	/** The rock's flight to the farthest point is the slowest it flies. */
	public GetBaseSpeedForLevel(level: number): number
	/** `attack_damage_pct` percent of the frog's attack damage. */
	public GetRawDamage(): number
}
