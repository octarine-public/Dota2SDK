// AUTO-GENERATED - do not edit.
/**
 * The Tidehunter boss's Ravage: past its cast point he channels, and as the channel ends a tendril
 * flies `projectile_width` wide at `speed` as far as `range`, dealing `damage` and stunning the
 * unit it strikes for `duration`. The tendril reaches `PredictionSDK.Threats` as the line it
 * flies; the cast and the channel as a line along the way he faces, setting out as the channel
 * ends.
 */
declare class dark_carnival_tidehunter_automaton_ravage extends Ability {
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The tendril sets out as the channel ends. */
	public GetBaseActivationDelayForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
