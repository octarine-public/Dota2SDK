// AUTO-GENERATED - do not edit.
/**
 * Curse of the Oldgrowth: each attack of Nature's Prophet or his treants lays a stack of curse on
 * the unit hit, one per attacker, burning and slowing it for `duration`
 * (`modifier_furion_curse_of_the_forest_instance`); a treant's stack is the weaker one.
 */
declare class furion_curse_of_the_forest extends Ability {
	/**
	 * A stack deals its damage only as it ticks: `damage_per_second` each second of `duration`,
	 * the first as it lands, the last as it ends - fewer under the unit's status resistance. Another
	 * attack of its attacker only puts its end off. The second is the server's own, not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
