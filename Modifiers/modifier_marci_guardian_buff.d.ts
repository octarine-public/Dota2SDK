// AUTO-GENERATED - do not edit.
declare class modifier_marci_guardian_buff extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** `lifesteal_pct` percent of what an attack of either partner deals, to both of them. */
	public HealFromBlow(healed: Unit, dealer: Unit, target: Unit, damage: number, ability?: Ability): number
	public get IsPurgable(): boolean
}
