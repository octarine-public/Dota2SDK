// AUTO-GENERATED - do not edit.
declare class razor_plasma_field extends Ability implements INuke {
	/** Its rings out now. */
	public Rings: number
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/** The wave on its way out: more the farther out it is as it reaches the unit. */
	public GetRawDamage(target: Unit): number
	/** Seconds from the cast its ring goes out and back in; 0 while it has none. */
	public get RingTime(): number
	/** Seconds after the first ring the talent's second sets out; 0 without it. */
	public get SecondDelay(): number
	/** The second ring's damage as a share of the first's. */
	public get SecondShare(): number
	/** Seconds after the cast the wave going out strikes `target`: 100 short of it, the server's search margin. */
	public StrikesOutAfter(target: Unit): number
	/** The strike of the wave going out at `target`, before reductions. */
	public DamageOut(target: Unit): number
	/**
	 * The wave on its way back strikes the unit again (`DamageBack`), when it reaches it
	 * (`ReachesAfter`), within the time its ring lasts; none at a unit that walks away meanwhile.
	 */
	public DamageOverTime(out: DamageTicks, _level: number, target?: Unit): boolean
	/** On its way back the wave strikes as far out as it was the server tick it passed the unit. */
	public DamageBack(target: Unit): number
	/**
	 * Seconds after the cast the wave on its way back strikes `target`: it grows a step each server
	 * tick, its radius over half of `total_ability_time`, until it is 100 past the radius (the
	 * server's search margin), shrinks back as fast, and strikes the tick after it passes the unit.
	 */
	public ReachesAfter(target: Unit): number
}
