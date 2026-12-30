// AUTO-GENERATED - do not edit.
/** Searing Swoop's burn on a unit in its fire. */
declare class modifier_black_dragon_fireball_burn extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/** Its ability's ticks, which the fire renewing it does not move (`DamageTicks.PhaseKept`). */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public IsDebuff(): this is IDebuff
}
