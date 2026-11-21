// AUTO-GENERATED - do not edit.
/**
 * Aeon Disk's Combo Breaker: no damage taken of any type and none dealt (its incoming and total
 * outgoing damage cut by the whole 100 percent), and `status_resistance`.
 */
declare class modifier_item_aeon_disk_buff extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
}
