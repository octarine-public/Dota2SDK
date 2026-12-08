// AUTO-GENERATED - do not edit.
declare class modifier_venomancer_poison_sting_ward extends modifier_venomancer_poison_sting {
	/** A ward's sting poisons the unit while it lasts, beside the hero's own (`DamageOverTime`). */
	public get IsDamageOverTime(): boolean
	/**
	 * The ticks of the hero's sting, each half its `damage`: the game sends a ward's sting no
	 * damage. It ticks on its own time, beside the hero's sting on the same unit; the ward's
	 * `poison_sting_potency` scales its slow, not its damage.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
