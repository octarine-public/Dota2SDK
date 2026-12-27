// AUTO-GENERATED - do not edit.
declare class modifier_life_stealer_open_wounds extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public PostDataUpdate(): void
	/** `heal_percent` percent of what an attack deals its parent, to whoever attacked. */
	public HealFromBlow(healed: Unit, dealer: Unit, target: Unit, damage: number, ability?: Ability): number
}
