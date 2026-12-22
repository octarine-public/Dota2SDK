// AUTO-GENERATED - do not edit.
/**
 * The Morphling boss's Tidal Wave: past its cast point he channels, sending out of himself a wave
 * every `wave_interval`, `wave_count` in all - a wall `wave_width` across and `wave_depth` deep
 * that runs `wave_distance` at `wave_speed`, striking the units it passes. The first goes the way
 * he faces `indicator_lead_time` into the channel, and the waves turn `wave_circles` times round
 * him. All of them reach `PredictionSDK.Threats` from his cast point on, each as the line it runs.
 */
declare class dark_carnival_morphling_automaton_tidal_wave extends Ability {
	public get SkillShotType(): ESkillShotType
	/** Half of `wave_width`: how far to either side of its way a wave strikes. */
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** A wave strikes as its front passes, along its whole width. */
	public get FlatFront(): boolean
	/** `wave_depth`: how far ahead of the point the game reports a wave still catches a unit. */
	public get FrontLead(): number
}
