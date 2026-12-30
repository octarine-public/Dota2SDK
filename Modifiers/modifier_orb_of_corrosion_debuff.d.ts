// AUTO-GENERATED - do not edit.
/**
 * Orb of Corrosion on an enemy: `corruption_armor` armor, none under a Desolator's; movement
 * slowed by `slow_melee` or `slow_ranged` percent, by its parent's own attack, and its health
 * restoration cut by `heal_reduction` percent - neither under Eye of Skadi's cold.
 */
declare class modifier_orb_of_corrosion_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public PostDataUpdate(): void
}
