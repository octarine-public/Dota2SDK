// AUTO-GENERATED - do not edit.
/**
 * Acid Spray on a unit in the acid, or an ally the talent armors. The acid ticks for everyone in it
 * by its own time, not from when the unit came in.
 */
declare class modifier_alchemist_acid_spray extends Modifier implements IDebuff, IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsBuff(): this is IBuff
	/**
	 * Its ability's ticks, kept to the time of the acid the unit stands in (`Threat.Start`), as many
	 * as that acid has left.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The ticks of each acid the unit stands in: every one hurts by its own time. */
	public DamageUntil(time: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, type?: DAMAGE_TYPES, hits?: DamageHits): number
	public get IsPurgable(): boolean
}
