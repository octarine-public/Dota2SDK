// AUTO-GENERATED - do not edit.
declare class primal_beast_onslaught extends Ability {
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * How far the charge `caster` winds up runs if it is let go now: `max_distance` times its power,
	 * which grows from `base_power` to the whole over `max_charge_time` of windup; none out of the
	 * windup. Short of the whole power it runs about 25 farther than this: the release takes a
	 * frame to arrive.
	 * @example
	 * const reaches = onslaught.ChargeReach(hero) >= hero.Distance2D(enemy)
	 */
	public ChargeReach(caster: Unit): number
	public get AppliesUnitState(): bigint
}
