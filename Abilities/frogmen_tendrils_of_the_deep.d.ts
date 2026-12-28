// AUTO-GENERATED - do not edit.
/**
 * Tendrils of the Deep, a Croaker's: three tendrils `projectile_width` wide flying at `speed`
 * for `range`, one toward the point and one `yaw_offset` degrees to each side of it, stunning the
 * units they hit.
 */
declare class frogmen_tendrils_of_the_deep extends Ability {
	/** Radians between the middle tendril and either outer one. */
	public get Spread(): number
	/** The outer tendrils' far edges, which the cone of the cast widens to. */
	public get EndRadius(): number
	/** Each tendril is as wide all along. */
	public get ProjectileEndRadius(): number
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	public GetBaseDamageForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** The tendrils stun the units they hit for `duration`. */
	public get AppliesUnitState(): bigint
}
