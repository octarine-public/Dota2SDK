// AUTO-GENERATED - do not edit.
/**
 * Atrophy Aura's tally of the damage it gives, as its stacks: the damage itself comes from
 * `modifier_abyssal_underlord_atrophy_aura_creep_buff`, `_hero_buff` and `_hero_permanent_buff`.
 */
declare class modifier_abyssal_underlord_atrophy_aura_dmg_buff_counter extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public get IsPurgable(): boolean
}
