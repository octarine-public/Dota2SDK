// AUTO-GENERATED - do not edit.
/** A sprung Psionic Trap's mark: a slow by its charge, and the burn of one charged to the full. */
declare class modifier_templar_assassin_trap_slow extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public get IsDamageOverTime(): boolean
	/**
	 * `trap_bonus_damage` over its whole duration, magical, a tick every `damage_tick_rate`, the first
	 * a tick after it was laid - wherever the unit goes; none of a trap not charged to the full.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
}
