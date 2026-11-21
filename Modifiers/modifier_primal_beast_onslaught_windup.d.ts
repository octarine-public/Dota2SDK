// AUTO-GENERATED - do not edit.
declare class modifier_primal_beast_onslaught_windup extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * Onslaught's windup: a cast of another spell or item, such as Rock Throw, lets the charge go
	 * at once, short of the target; Trample, taken at once, leaves it on.
	 */
	public get IsCharge(): boolean
	public get ChargeTakesInstant(): boolean
	public get IsPurgable(): boolean
}
