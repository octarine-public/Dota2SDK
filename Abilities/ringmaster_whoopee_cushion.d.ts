// AUTO-GENERATED - do not edit.
/**
 * Whoopee Cushion, a souvenir: Ringmaster leaps `leap_distance` the way he faces and leaves a cloud
 * that slows behind him.
 */
declare class ringmaster_whoopee_cushion extends Ability {
	public GetHitTime(unit: Unit | Vector3, movement?: boolean, directionalMovement?: boolean, currentTurnRate?: boolean): number
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** He leaps the way he faces. */
	public get MovesAlongFacing(): boolean
	/** How far he leaps: `leap_distance`. */
	public get MoveLength(): number
	/** The leap from the game time `landsAt` the way he faces (`MotionAlong`). */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
	/** The leap facing the way `way`, `leap_speed` fast. */
	public MotionAlong(target: Unit, _from: Vector3, way: Vector3, landsAt: number): Nullable<Motion>
}
