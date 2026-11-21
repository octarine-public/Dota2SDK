// AUTO-GENERATED - do not edit.
declare class modifier_largo_groovin extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public PostDataUpdate(): void
	/**
	 * Armor it gives, Amphibian Rhapsody's `armor_per_stack` for each stack, paired with whether it
	 * is switched off: never.
	 */
	public GetBonusPhysicalArmor(): [number, boolean]
	/**
	 * Flat mana cost reduction it gives, `song_cost_reduction_per_stack_tooltip` for each stack,
	 * paired with whether it is switched off: while `modifier_largo_amphibian_rhapsody_self` is
	 * not on its parent, as seen after each entity update.
	 */
	public GetManaCostReductionConstant(): [number, boolean]
	public get IsPurgable(): boolean
}
