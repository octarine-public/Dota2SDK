// AUTO-GENERATED - do not edit.
declare class leshrac_diabolic_edict extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The explosions around Leshrac: `num_explosions` of them, `damage` each at a unit it picks
	 * (`TickChance`), the first as it is cast and the rest spread over its `AbilityDuration` but a
	 * tick; none after a unit walks out of `radius`. They come every (duration minus a tick) /
	 * (explosions minus 1) s, the server's own spacing: 0.2 s and a little for 40 in 8 s.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * Chance an explosion strikes `target` where it stands: each picks one of the enemy heroes,
	 * creeps and buildings within `radius` of Leshrac and their hull at random - surely the one
	 * alone there.
	 */
	public TickChance(target: Unit, _tick: number): number
}
