// AUTO-GENERATED - do not edit.
/**
 * The giant clown's Melee Smash: as its swing, timed by `base_swing_speed`, ends, it attacks the
 * units within `impact_radius` of a spot toward the point. It reaches `PredictionSDK.Threats` as
 * that circle from the swing's start.
 */
declare class giant_clown_melee_smash extends Ability {
	/** The smash stuns the units it lands on for `stun_duration`. */
	public get AppliesUnitState(): bigint
	public GetBaseAOERadiusForLevel(level: number): number
	public GetRawDamage(): number
}
