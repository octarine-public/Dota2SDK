// AUTO-GENERATED - do not edit.
declare class item_giants_ring extends Item {
	/** Seconds between two blows of its bearer's trample; the item's data does not say. */
	public static readonly TrampleInterval = 0.5
	/** Its trample is magical: the data names no type. */
	public get DamageType(): DAMAGE_TYPES
	/**
	 * The enemies within `damage_radius` of its bearer take `pct_str_damage_per_second` percent of
	 * his strength a second, in a blow each `TrampleInterval` for as long as he carries it.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
