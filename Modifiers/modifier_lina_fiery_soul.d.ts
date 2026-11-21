// AUTO-GENERATED - do not edit.
declare class modifier_lina_fiery_soul extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** A spell's damage with Fiery Soul: `rawDamage` plus `bonus_spell_damage` for each stack. */
	public GetSpellBonusDamage(rawDamage: number): number
}
