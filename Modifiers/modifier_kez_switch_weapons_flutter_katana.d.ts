// AUTO-GENERATED - do not edit.
/**
 * The katana swap's bonus is base attack damage the server gives through the katana stance
 * (`MODIFIER_PROPERTY_BASEATTACK_BONUSDAMAGE`, `katana_swap_bonus_damage` while this is on): the
 * hero's networked base damage carries it already, so this declares no damage of its own.
 */
declare class modifier_kez_switch_weapons_flutter_katana extends Modifier implements IBuff {
	public readonly IsHidden: boolean
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public get IsPurgable(): boolean
}
