// AUTO-GENERATED - do not edit.
declare class modifier_shredder_chakram_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** The blade spins over the unit while it stays near (`DamageOverTime`). */
	public get IsDamageOverTime(): boolean
	/**
	 * Its blade's ticks while Timbersaw's mana pays for the spin: the blade lays the debuff anew
	 * as it stops, its `CreationTime` then, and ticks each `damage_interval` from then on; its
	 * renewals keep that time. Laid by the pass of the flying blade, the ticks come later than
	 * these.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public PostDataUpdate(): void
}
