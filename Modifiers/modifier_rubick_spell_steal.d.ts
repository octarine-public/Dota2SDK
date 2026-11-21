// AUTO-GENERATED - do not edit.
declare class modifier_rubick_spell_steal extends Modifier implements IBuff {
	/**
	 * Spell amplification in percent a stolen spell gets, `spell_amp_percent` at its level; 0
	 * without a parent.
	 */
	public CachedSpellAmpDamage: number
	/**
	 * Percent off a stolen spell's mana cost, `stolen_mana_reduction` at its level; 0 without a
	 * parent.
	 */
	public CachedManaCostReduction: number
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get ForceVisible(): boolean
	public IsBuff(): this is IBuff
	public get IsPurgable(): boolean
}
