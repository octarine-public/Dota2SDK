// AUTO-GENERATED - do not edit.
declare class jakiro_liquid_ice extends Ability {
	/** The frost is laid on its target as the attack ends, landed or not. */
	public get StrikesOnMiss(): boolean
	/** What the frost deals its target as it is laid. */
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The frost the icy attack lays on its target: `pct_health_damage` percent of the unit's
	 * maximum health a second over each `tick_rate` for `duration`, the first a tick after it is
	 * laid, the last as it ends; another attack renews the time, not the ticks'.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
