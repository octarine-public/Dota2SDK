// AUTO-GENERATED - do not edit.
declare class modifier_drow_ranger_frost_arrows extends Modifier {
	/** Attack damage a Frost Arrow adds, `damage` at its level. */
	public CachedDamage: number
	/**
	 * Damage a Frost Arrow adds against `target`: `CachedDamage`, plus
	 * `shard_bonus_damage_per_stack` for each stack of
	 * `modifier_drow_ranger_frost_arrows_hypothermia` on it.
	 */
	public ArrowDamage(target: Unit): number
	/**
	 * `ArrowDamage` against `target`, the arrow's whole damage.
	 * @deprecated use ArrowDamage
	 */
	public BonusDamagePerStack(target: Unit): number
}
