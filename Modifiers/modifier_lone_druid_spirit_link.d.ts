// AUTO-GENERATED - do not edit.
declare class modifier_lone_druid_spirit_link extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** `lifesteal_percent` percent of what an attack of one of the two deals, to the other alone. */
	public HealFromBlow(healed: Unit, dealer: Unit, target: Unit, damage: number, ability?: Ability): number
	public get IsPurgable(): boolean
}
