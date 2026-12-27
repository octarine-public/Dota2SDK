// AUTO-GENERATED - do not edit.
declare class modifier_life_stealer_feast extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** `hp_leech_percent` of the maximum health of an enemy that is no building. */
	public HealFromBlow(healed: Unit, dealer: Unit, target: Unit, _damage: number, ability?: Ability): number
}
