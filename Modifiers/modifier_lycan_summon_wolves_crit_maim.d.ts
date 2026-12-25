// AUTO-GENERATED - do not edit.
declare class modifier_lycan_summon_wolves_crit_maim extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * Cripple's bleed: `maim_damage` magical damage every second of `maim_duration`, the first a
	 * second after it is laid. Another bite lays a bleed of its own beside it.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
}
