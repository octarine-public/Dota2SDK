// AUTO-GENERATED - do not edit.
declare class item_orb_of_venom extends Item {
	/** Its poison is magical: the data names no type. */
	public get DamageType(): DAMAGE_TYPES
	/**
	 * The unit its bearer's attack poisons takes `damage` each `tick_interval` for
	 * `poison_duration`, the first a tick after the hit, the last as it ends.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
