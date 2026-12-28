// AUTO-GENERATED - do not edit.
/**
 * Hurl Big Boulder, a Mud Golem's: a boulder lobbed at a point, dealing `base_damage` and
 * stunning for `stun_duration` within `impact_radius` where it lands. Its arc shows where and
 * when that is.
 */
declare class mud_golem_hurl_big_boulder extends Ability {
	public get AppliesUnitState(): bigint
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The boulder's flight to the farthest point is the slowest it flies. */
	public GetBaseSpeedForLevel(level: number): number
	/** Its data times the rock's flight. */
	public get TimesFlight(): boolean
	/**
	 * `min_travel_time` for a point at the golem, `max_travel_time` at its cast range
	 * (`BaseCastRange`) or farther, in proportion between.
	 */
	public FlightTo(distance: number, _hull: number): number
	/** It flies over whatever is in its way and lands at its point at once. */
	public PassesFor(_hull: number): number
}
