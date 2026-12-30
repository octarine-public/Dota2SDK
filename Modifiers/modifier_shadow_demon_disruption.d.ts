// AUTO-GENERATED - do not edit.
declare class modifier_shadow_demon_disruption extends Modifier implements IBuff, IDebuff, IShield, IDisable {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly DebuffModifierName: string
	public readonly ShieldModifierName: string
	/** Out of the game while it lasts. */
	public get States(): Nullable<bigint>
	public IsDebuff(): this is IDebuff
	public IsBuff(): this is IBuff
	public IsDisable(): this is IDisable
	public IsShield(): this is IShield
	public get IsPurgable(): boolean
}
