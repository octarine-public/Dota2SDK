// AUTO-GENERATED - do not edit.
/**
 * The ranged clown's shot: a projectile `attack_width_initial` wide, widening to
 * `attack_width_end`, flying at `attack_speed` from him toward the point for `attack_distance` and
 * dealing his attack damage. It reaches `PredictionSDK.Threats` as a line, from his cast point on.
 */
declare class ranged_clown_attack extends Ability {
	public get EndRadius(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetRawDamage(): number
}
