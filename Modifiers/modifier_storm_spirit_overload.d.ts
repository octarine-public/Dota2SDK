// AUTO-GENERATED - do not edit.
/**
 * Overload's charge on Storm Spirit: the first attack of his to land bursts for `overload_damage`
 * round the unit it hits, which spends it.
 */
declare class modifier_storm_spirit_overload extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** One hit spends the charge, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/** The burst of his next hit on another unit, on `victim` within `overload_aoe` of that unit. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
