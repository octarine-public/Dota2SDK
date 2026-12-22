// AUTO-GENERATED - do not edit.
declare class modifier_spirit_breaker_charge_of_darkness extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * Charge of Darkness: Spirit Breaker runs at the target till he bashes it. A Nether Strike given
	 * in it takes the charge off, its stun never landing.
	 */
	public get IsCharge(): boolean
	/** Bulldoze given in the charge leaves it on. */
	public get ChargeTakesInstant(): boolean
	/** A move or an attack order given in the charge ends it the next tick. */
	public get OrderEndsCharge(): boolean
	public get IsPurgable(): boolean
}
