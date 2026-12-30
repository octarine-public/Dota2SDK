// AUTO-GENERATED - do not edit.
/**
 * Eye of Skadi's cold on an enemy: movement slowed by `cold_slow_melee` or `cold_slow_ranged`
 * percent and attack speed by `cold_attack_slow_melee` or `cold_attack_slow_ranged`, by its
 * parent's own attack, and its health restoration cut by `restoration_reduction` percent.
 */
declare class modifier_item_skadi_slow extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public get IsPurgable(): boolean
}
