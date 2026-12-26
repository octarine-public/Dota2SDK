// AUTO-GENERATED - do not edit.
/**
 * The Tidehunter boss's Ravage: past its cast point he channels, and as the channel ends a tendril
 * sets out from him at every hero of the other side, however far, at the spot the hero stands on
 * then. It flies `projectile_width` to either side at `speed` as far as `range`, dealing `damage` to
 * the first unit it strikes and stunning it for `duration`. The tendrils reach
 * `PredictionSDK.Threats` as the lines they fly; the cast and the channel as the ground round him
 * too near to walk out of a tendril's path from, struck as they set out.
 */
declare class dark_carnival_tidehunter_automaton_ravage extends Ability {
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The tendrils set out as the channel ends. */
	public GetBaseActivationDelayForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
