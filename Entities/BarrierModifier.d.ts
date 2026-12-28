// AUTO-GENERATED - do not edit.
/**
 * The base of the barriers against every kind of damage whose strength the server sends with the
 * modifier.
 */
declare abstract class BarrierModifier extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly HasVisualShield = true
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	/** Damage it still takes before it is gone. */
	public get Left(): number
	public get StackCount(): number
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
}
