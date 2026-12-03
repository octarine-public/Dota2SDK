// AUTO-GENERATED - do not edit.
declare class pugna_life_drain extends Ability implements INuke {
	public IsNuke(): this is INuke
	/**
	 * The drain is a channel its data gives no channel time: it runs for its duration, and a walk,
	 * an attack or a cast of its caster's ends it.
	 */
	public get MaxChannelTime(): number
	/**
	 * At an enemy the drain deals its damage only as it ticks, for its `AbilityDuration`:
	 * `life_drain` a second over each `tick_rate`, the first a tick after it lands, the last as
	 * it ends.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
