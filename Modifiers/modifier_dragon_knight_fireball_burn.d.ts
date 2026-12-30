// AUTO-GENERATED - do not edit.
declare class modifier_dragon_knight_fireball_burn extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** Its ability's ticks, which the fire renewing it does not move (`DamageTicks.PhaseKept`). */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public get IsPurgable(): boolean
}
