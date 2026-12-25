// AUTO-GENERATED - do not edit.
declare class modifier_wisp_tether_slow extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/**
	 * With Aghanim's Shard the tether hurts the unit it touches: `damage` a second each `tick_rate`,
	 * the first that long after it touched it, for as long as it does.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	public IsDebuff(): this is IDebuff
}
