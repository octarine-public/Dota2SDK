// AUTO-GENERATED - do not edit.
declare class modifier_innate_riki_backstab extends Modifier {
	/**
	 * Backstab's `damage_multiplier` at its level: the damage it adds for each point of the
	 * attacker's agility.
	 */
	public CachedMulDamage: number
	/**
	 * Damage Backstab adds to an attack of `caster` on `target`: `CachedMulDamage` times the
	 * caster's `TotalAgility`, at `ally_multiplier` percent on a unit that is not its enemy. 0 on a
	 * building, and unless `caster` stands within `backstab_angle` degrees of straight behind
	 * `target`.
	 * @param withoutCalculation leaves the angle out
	 */
	public GetAttackBonusDamage(caster: Unit, target: Unit, withoutCalculation?: boolean): number
}
