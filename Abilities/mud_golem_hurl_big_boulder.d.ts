// AUTO-GENERATED - do not edit.
/**
 * Hurl Big Boulder, a Mud Golem's: a boulder lobbed at a point, dealing `base_damage` and
 * stunning for `stun_duration` within `impact_radius` where it lands.
 */
declare class mud_golem_hurl_big_boulder extends Ability {
	public get AppliesUnitState(): bigint
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * `min_travel_time` for a point at the golem, `max_travel_time` at its cast range
	 * (`BaseCastRange`) or farther, in proportion between.
	 */
	public FlightTo(distance: number, _hull: number): number
}
