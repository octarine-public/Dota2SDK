// AUTO-GENERATED - do not edit.
/**
 * Invading Force, Underlord's innate, on an allied hero that teleported - `dark_portal_multiplier`
 * times as strong through Fiend's Gate: a barrier against physical damage holding the health the
 * game sends, and `bonus_ms` percent more movement speed.
 */
declare class modifier_underlord_portal_buff extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	public get StackCount(): number
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
}
