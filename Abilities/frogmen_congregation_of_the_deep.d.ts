// AUTO-GENERATED - do not edit.
/**
 * Congregation of the Deep, an Ancient Croaker's: `projectile_count` arms `projectile_width`
 * wide flying at `speed` for `range` all around it, the first where it faces, stunning the units
 * they hit.
 */
declare class frogmen_congregation_of_the_deep extends Ability {
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	public GetBaseDamageForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** The arms stun the units they hit for `duration`. */
	public get AppliesUnitState(): bigint
}
