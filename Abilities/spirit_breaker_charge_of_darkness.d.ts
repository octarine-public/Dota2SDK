// AUTO-GENERATED - do not edit.
declare class spirit_breaker_charge_of_darkness extends Ability {
	public get ChargesTarget(): boolean
	/** The Greater Bash it ends in deals magical damage; the data gives the charge no kind of its own. */
	public DamageTypeOf(): DAMAGE_TYPES
	/**
	 * The Greater Bash the charge ends in, by the speed Spirit Breaker has gathered in it by then
	 * (`context.Time`, now with none told); none before he learns the bash.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * Move speed the charge adds `seconds` into it: `min_movespeed_bonus_pct` percent of
	 * `movement_speed` as it begins, all of it after `windup_time`.
	 */
	public SpeedGained(seconds: number): number
	/**
	 * Seconds the charge runs to a unit `distance` away with hull `hull`, to `ChargeContact` short of
	 * it, gathering speed as it goes (`SpeedGained`), a tick after the cast.
	 */
	public FlightTo(distance: number, hull: number): number
	public get AppliesUnitState(): bigint
	/**
	 * Game time in seconds the ability last made a particle, as a charge does when it begins; 0
	 * before the first charge, and from when the charge's target loses
	 * `modifier_spirit_breaker_charge_of_darkness_vision`.
	 */
	public StartedChargingTime: number
	/**
	 * Entity index of the unit the charge runs at: the latest given
	 * `modifier_spirit_breaker_charge_of_darkness_vision` by it, for `EntityManager.EntityByIndex`.
	 * `EntityManager.INVALID_INDEX` when no charge runs.
	 */
	public ChargeTargetIndex: number
	/**
	 * The tracking projectile that carries Spirit Breaker through the running charge: one with no
	 * particle and no source, made the frame the charge began. `undefined` outside a charge, and
	 * when none was found.
	 */
	public CurrentProjectile: Nullable<TrackingProjectile>
	/**
	 * Entity indices of the units that carry the running charge's
	 * `modifier_spirit_breaker_charge_of_darkness_vision`; emptied as the charge ends.
	 */
	public readonly InteranlTargets: Set<number>
	public GetBaseAOERadiusForLevel(level: number): number
	public get CastRange(): number
}
