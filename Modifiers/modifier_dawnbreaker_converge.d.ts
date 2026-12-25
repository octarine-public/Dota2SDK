// AUTO-GENERATED - do not edit.
declare class modifier_dawnbreaker_converge extends Modifier implements IDebuff {
	/** Seconds the trail's debuff stays on a unit after it walks off; not in the data. */
	public static readonly Linger = 1
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * The trail strikes the unit `burn_damage` a second from when it steps on, each `burn_interval`
	 * stretched as debuffs last on it (`Unit.GetDebuffDurationFactor`). It goes on while the trail
	 * lasts (`flare_debuff_duration`) and its debuff lingers after, the last strike as that ends.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
