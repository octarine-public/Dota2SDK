// AUTO-GENERATED - do not edit.
declare class modifier_pudge_rot extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/** Notes a tick of Rot that hurt the unit of index `victim` now: the next comes a `rot_tick` on. */
	public static Burnt(victim: number): void
	public IsDebuff(): this is IDebuff
	/**
	 * Rot's ticks (`Ability.DamageOverTime`), each counted from the one before (`GatedTicks`) since the
	 * debuff was laid. Of one first seen running the next comes a `rot_tick` after the last seen on
	 * the unit, or any tick now once that is behind.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
