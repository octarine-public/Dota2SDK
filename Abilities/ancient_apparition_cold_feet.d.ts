// AUTO-GENERATED - do not edit.
declare class ancient_apparition_cold_feet extends Ability {
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/**
	 * Cold Feet deals its damage only as it ticks: `damage_per_second` over each half second, the
	 * first as it lands, the last half a second before it ends and turns into the freeze. The half
	 * second is not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The stun of the freeze. */
	public get MoreUnitState(): bigint
	/** The freeze comes as the ticks end. */
	public get MoreComesLater(): boolean
	/** It does their whole `AbilityDuration` after the cast. */
	public get HitStateLag(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public get Range(): number
	/** How far from where the ticks began the unit gets free of them: `break_distance`. */
	public TetherRangeOf(_target: Unit): number
}
