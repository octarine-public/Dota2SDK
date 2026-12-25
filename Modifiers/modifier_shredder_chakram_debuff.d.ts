// AUTO-GENERATED - do not edit.
declare class modifier_shredder_chakram_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** The blade spins over the unit while it stays near (`DamageOverTime`). */
	public get IsDamageOverTime(): boolean
	/**
	 * Its blade's ticks while Timbersaw's mana pays for the spin: each `damage_interval` from the
	 * time the blade stopped (`shredder_chakram.SpinsSince`), whenever the unit came to it. With no
	 * blade seen spinning, none for the `pass_slow_duration` the pass of a flying one lays it for,
	 * then from its own start.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public PostDataUpdate(): void
}
