// AUTO-GENERATED - do not edit.
/**
 * Onslaught: he winds up for as long as `max_charge_time`, then charges at `charge_speed`, turning
 * as he goes, knocking away and stunning each unit within `knockback_radius` he runs into once.
 */
declare class primal_beast_onslaught extends Ability {
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The whole windup, `max_charge_time`. */
	public get WindsUpFor(): number
	/**
	 * How far the charge `caster` winds up runs if it is let go now: `max_distance` times its power,
	 * which grows from `base_power` to the whole over `max_charge_time` of windup; none out of the
	 * windup. Short of the whole power it runs about 25 farther than this: the release takes a
	 * frame to arrive.
	 * @example
	 * const reaches = onslaught.ChargeReach(hero) >= hero.Distance2D(enemy)
	 */
	public ChargeReach(caster: Unit): number
	/** The way its windup has earned (`ChargeReach`) while that is known, else `max_distance`. */
	public get ChargeRange(): number
	public get AppliesUnitState(): bigint
}
