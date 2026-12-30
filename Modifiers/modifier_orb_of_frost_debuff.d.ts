// AUTO-GENERATED - do not edit.
/**
 * Orb of Frost's cold on an enemy: movement slowed by `slow_melee` or `slow_ranged` percent, by
 * its parent's own attack, and its health restoration cut by `heal_reduction` percent - neither
 * while Orb of Corrosion's or Eye of Skadi's is on it.
 */
declare class modifier_orb_of_frost_debuff extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
}
