// AUTO-GENERATED - do not edit.
declare class modifier_skeleton_king_hellfire_blast extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/** Notes a hurt of Wraithfire Blast on the unit of index `victim` now. */
	public static Burnt(victim: number): void
	public IsDebuff(): this is IDebuff
	/**
	 * The burn's ticks (`Ability.DamageOverTime`): each comes a second after the one before, so the
	 * one due right as the burn ends lands only while they run on time.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public get IsPurgable(): boolean
}
