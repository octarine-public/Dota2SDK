// AUTO-GENERATED - do not edit.
declare class spirit_breaker_charge_of_darkness extends Ability {
	public get ChargesTarget(): boolean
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
