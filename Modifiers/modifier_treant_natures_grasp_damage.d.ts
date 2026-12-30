// AUTO-GENERATED - do not edit.
declare class modifier_treant_natures_grasp_damage extends Modifier implements IDebuff {
	public readonly IsHidden = false
	/** Name of the buff modifier: its own, `modifier_treant_natures_grasp_damage`. */
	public readonly BuffModifierName: string
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsBuff(): this is IBuff
	/** Its ability's ticks, which the vines renewing it do not move (`DamageTicks.PhaseKept`). */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
