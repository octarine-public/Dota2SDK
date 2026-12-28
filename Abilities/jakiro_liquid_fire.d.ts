// AUTO-GENERATED - do not edit.
declare class jakiro_liquid_fire extends Ability {
	/** The burn is laid round its target as the attack ends, landed or not. */
	public get StrikesOnMiss(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The burn the fiery attack lays on the units within `radius` of its target: `damage` and
	 * `pct_health_damage` percent of the unit's maximum health a second over each `tick_rate` for
	 * `AbilityDuration`, the first a tick after it, the last as it ends - no blow of its own.
	 * Another attack renews the time, not the ticks'.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
