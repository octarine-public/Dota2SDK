// AUTO-GENERATED - do not edit.
declare class earth_spirit_magnetize extends Ability {
	public get CastRange(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** It lands on a unit in a cyclone, and on one out of the game; its ticks hurt it once it is out. */
	public get KeptOffBy(): bigint
	/**
	 * Magnetize deals its damage only as it ticks: `damage_per_second` over each half of its
	 * `damage_interval`, the first that long after it lands, the last as it ends
	 * (`damage_duration`); a remnant's explosion renews its time, not its ticks'. The half is the
	 * server's own, not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * How near a magnetized enemy a Stone Remnant has to stand to take Magnetize from it:
	 * `rock_search_radius`.
	 */
	public get RemnantSearchRadius(): number
	/**
	 * How far around a remnant that took Magnetize the enemies get it, `rock_explosion_radius`:
	 * those without it take it, those with it have it renewed to its full time. The remnant spreads
	 * it once only, about 0.27 s after it is called, and stays.
	 * @example
	 * const spreads = magnetize.SpreadRadius
	 * stoneCaller.UseAbility(magnetized.Position.Extend2D(enemy.Position, spreads / 2))
	 */
	public get SpreadRadius(): number
}
