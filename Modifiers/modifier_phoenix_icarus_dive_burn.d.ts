// AUTO-GENERATED - do not edit.
declare class modifier_phoenix_icarus_dive_burn extends Modifier {
	public readonly IsHidden = false
	/** Name of the debuff modifier: its own, `modifier_phoenix_icarus_dive_burn`. */
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** Its ability's ticks, sure: the dive touched the unit already. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
