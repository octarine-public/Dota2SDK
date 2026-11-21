// AUTO-GENERATED - do not edit.
declare class modifier_centaur_double_edge_damage_tracking extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get StackCount(): number
	/**
	 * What it adds to Double Edge's damage: the number it carries, which `StackCount` shows too.
	 * The same for any target.
	 */
	public GetBonusDamage(_target: Unit): number
	public IsBuff(): this is IBuff
	public get IsPurgable(): boolean
}
