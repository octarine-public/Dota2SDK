// AUTO-GENERATED - do not edit.
declare class modifier_ember_spirit_immolation_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public GetTexturePath(): string
	public IsDebuff(): this is IDebuff
	/** Its ability's ticks, which the aura renewing it does not move (`DamageTicks.PhaseKept`). */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
