// AUTO-GENERATED - do not edit.
declare class modifier_rune_shield extends Modifier implements IShield {
	public readonly IsHidden = false
	public readonly HasVisualShield = true
	public readonly ShieldModifierName: string
	public get StackCount(): number
	/**
	 * Damage the shield still blocks: half its parent's `MaxHP` as it was when the shield came on,
	 * less what it took (`NetworkArmor`).
	 */
	public get CurrentShield(): number
	public GetTexturePath(small?: boolean): string
	public IsShield(): this is IShield
}
