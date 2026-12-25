// AUTO-GENERATED - do not edit.
/**
 * Electric Rave, Overload's Shard, on Storm Spirit or an ally: its next hits, as many as it has
 * charges left, each burst for `overload_damage` round the unit they land on.
 */
declare class modifier_storm_spirit_electric_rave extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** Each hit spends a charge, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/** The bursts of its next hits on another unit, on `victim` within `overload_aoe` of that unit. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
