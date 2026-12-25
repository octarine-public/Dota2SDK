// AUTO-GENERATED - do not edit.
declare class mirana_starfall extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** Seconds from the cast's end until the second star lands. */
	public get SecondStarTime(): number
	public get HomingTime(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The second star falls with no modifier of its own on the unit. */
	public get CastTicksFor(): number
	/**
	 * The second star, as long after the first one lands as it appears after it:
	 * `secondary_starfall_damage_percent` of `damage` at the enemy nearest to Mirana within
	 * `starfall_secondary_radius` (`TickChance`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** Whether the second star takes `target`: the enemy nearest to Mirana within its radius. */
	public TickChance(target: Unit, _tick: number): number
	/**
	 * The wave takes only the enemies Mirana's side sees as the cast ends: one in the fog, within
	 * the radius, gets the second star alone. Judged by what is seen now, on top of what any cast's
	 * effect needs (`Ability.CanHitAt`): a foe of the local player's while it is visible, a unit of
	 * ours while the other side sees it.
	 */
	public CanHitAt(target: Unit, time: number): boolean
}
