// AUTO-GENERATED - do not edit.
declare class sniper_shrapnel extends Ability implements IDebuff {
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The shrapnel deals its damage only as it ticks, once its `damage_delay` has gone: each second
	 * of `duration`, the first at once, the last as it ends, `shrapnel_damage` each at the units in
	 * `radius`, on a time of their own from the moment each comes in; none after a unit walks out.
	 * The second is the server's own, not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseActivationDelayForLevel(level: number): number
}
