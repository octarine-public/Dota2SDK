// AUTO-GENERATED - do not edit.
declare class modifier_obsidian_destroyer_astral_imprisonment_prison extends Modifier implements IDebuff, IBuff, IDisable, IShield {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly DebuffModifierName: string
	public readonly ShieldModifierName: string
	/** Out of the game for an enemy; an ally's, whom the prison may let walk, are learnt. */
	public get States(): Nullable<bigint>
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	public IsDisable(): this is IDisable
	public IsDebuff(): this is IDebuff
	public get IsPurgable(): boolean
}
