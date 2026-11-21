// AUTO-GENERATED - do not edit.
/**
 * Winter's Curse on the units it turns on its target: `bonus_attack_speed` attack speed, and
 * `damage_reduction` percent less damage from anything but Winter Wyvern and the units her player
 * owns (`Unit.PlayerOwnerID`).
 */
declare class modifier_winter_wyvern_winters_curse extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public get IsPurgable(): boolean
	public IsDebuff(): this is IDebuff
}
