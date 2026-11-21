// AUTO-GENERATED - do not edit.
declare class modifier_shredder_reactive_armor_bomb extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly HasVisualShield = true
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	public get StackCount(): number
	/**
	 * Damage the shield's blast deals if it ends now, before resistances: `base_explosion` plus the
	 * shield left, `max_shield` less the modifier's `NetworkArmor`.
	 */
	public get CurrentShieldDamage(): number
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
}
