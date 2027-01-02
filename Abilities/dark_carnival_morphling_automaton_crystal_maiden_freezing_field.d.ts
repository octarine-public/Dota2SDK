// AUTO-GENERATED - do not edit.
/**
 * {@link crystal_maiden_freezing_field} with the Morphling boss's values, cast as he is Crystal
 * Maiden. It reaches `PredictionSDK.Threats` as the field round him while
 * `modifier_dark_carnival_morphling_automaton_freezing_field` lasts.
 */
declare class dark_carnival_morphling_automaton_crystal_maiden_freezing_field extends crystal_maiden_freezing_field {
	/** Seconds between two explosions: the data gives `explosion_interval` itself, not their number. */
	public get ExplosionInterval(): number
	/** An explosion each `explosion_interval` of the channel, striking by chance (`TickChance`). */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** No Frostbite comes with the boss's field. */
	public BesideOverTime(): boolean
}
