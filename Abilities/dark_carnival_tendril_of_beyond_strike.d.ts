// AUTO-GENERATED - do not edit.
/**
 * The tendril of beyond's strike: it comes down along the line it faces, `strike_cast_range` long
 * and `strike_radius` to either side. It reaches `PredictionSDK.Threats` as that line from its cast
 * point on.
 */
declare class dark_carnival_tendril_of_beyond_strike extends Ability {
	/** The strike stuns the units it lands on for `stun_duration`. */
	public get AppliesUnitState(): bigint
	/** The game warns of it with a line from the tendril. */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
}
