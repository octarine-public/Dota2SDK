// AUTO-GENERATED - do not edit.
declare class razor_plasma_field extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/** The wave on its way out: more the farther out it is as it reaches the unit. */
	public GetRawDamage(target: Unit): number
	/**
	 * The wave on its way back strikes the unit again (`TickBonus`), when it reaches it
	 * (`ReachesAfter`), within the time its ring lasts; none at a unit that walks away meanwhile.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/** On its way back the wave strikes as far out as it was the server tick it passed the unit. */
	public TickBonus(target: Unit): number
	/**
	 * Seconds after the cast the wave on its way back strikes `target`: it grows a step each server
	 * tick, its radius over half of `total_ability_time`, until it is 100 past the radius (the
	 * server's search margin), shrinks back as fast, and strikes the tick after it passes the unit.
	 */
	public ReachesAfter(target: Unit): number
}
