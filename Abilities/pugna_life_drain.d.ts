// AUTO-GENERATED - do not edit.
declare class pugna_life_drain extends Ability implements INuke {
	public IsNuke(): this is INuke
	public get Beside(): IThreatAbility
	/** With the Shard, cast at Pugna's own Nether Ward it drains the units within its cast range of the ward. */
	public TakesBeside(centre: Unit, position: Vector3, hull: number): boolean
	/** Its ticks come from the modifier it lays, the end of its channel brings nothing. */
	public get ChannelLands(): boolean
	/**
	 * The drain is a channel its data gives no channel time: it runs for its duration, and a walk or
	 * an attack of its caster's ends it, or a cast that does not keep it (`Ability.KeepsChannel`) -
	 * Pugna's own do.
	 */
	public get MaxChannelTime(): number
	/**
	 * At an enemy the drain deals its damage only as it ticks, for its `AbilityDuration`:
	 * `life_drain` a second over each `tick_rate`, the first a tick after it lands, the last as
	 * it ends.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
