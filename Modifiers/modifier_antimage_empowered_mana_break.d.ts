// AUTO-GENERATED - do not edit.
declare class modifier_antimage_empowered_mana_break extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	/**
	 * Blink's `empowered_max_burn_pct_tooltip` at its level: the percent of the target's max mana a
	 * Mana Break hit burns on top of its `mana_per_hit_pct` while this is on.
	 */
	public CachedBonusManaBurn: number
	public IsBuff(): this is IBuff
	public GetTexturePath(): string
	public get IsPurgable(): boolean
}
