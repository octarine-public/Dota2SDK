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
	/**
	 * The charge as the windup runs out, at a unit in its way: beside him, or before him as he faces
	 * now, within `knockback_radius` of the line. Let go sooner, it comes sooner.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
