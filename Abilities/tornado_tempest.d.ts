// AUTO-GENERATED - do not edit.
/**
 * The storm of the tornado a Wildwing calls (`enraged_wildkin_tornado`), on the tornado itself: it
 * slows the enemies within `far_radius` and hurts them every `tick_rate`, more within
 * `near_radius`.
 */
declare class tornado_tempest extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The tornado hurts the enemies within `far_radius` of it for as long as it stands:
	 * `far_damage` a second over each `tick_rate`, on its own clock whoever walks in, the first a
	 * tick after it appears; none after a unit walks out. A unit within `near_radius` takes
	 * `near_damage` instead (`modifier_tornado_tempest`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
