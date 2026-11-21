// AUTO-GENERATED - do not edit.
declare class modifier_lion_finger_of_death_kill_counter extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * Damage with the kills counted: `rawDamage` plus Finger of Death's `damage_per_kill` for each
	 * stack.
	 */
	public GetSpellBonusDamage(rawDamage: number): number
	public get IsPurgable(): boolean
}
