// AUTO-GENERATED - do not edit.
declare class huskar_burning_spear extends Ability {
	/**
	 * The burn a spear lays: `burn_damage` and `burn_damage_max_pct` percent of the unit's maximum
	 * health each second for `duration`, the first a second after the attack, the last as it ends.
	 * Each spear burns for its own time, a later one keeps none of the others on; those on one unit
	 * tick together, in the time of the first. The second is the server's own, not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
