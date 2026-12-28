// AUTO-GENERATED - do not edit.
/** Wolf Bite - Aghanim's Scepter: an allied hero bites as a wolf; never Lycan himself. */
declare class lycan_wolf_bite extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_lycan_shapeshift"
	public IsBuff(): this is IBuff
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
