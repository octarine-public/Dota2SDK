// AUTO-GENERATED - do not edit.
/**
 * Waning Rift: Puck jumps to the point, at most `max_distance` off (its cast range), and the rift
 * goes off round where he lands, `radius` wide. Cast farther, he jumps `max_distance` its way
 * without a walk, so a target within `max_distance` and `radius` is caught from where he stands
 * (`ReachOf`).
 */
declare class puck_waning_rift extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** Cast beyond its range, Puck jumps its range that way: the order walks him nowhere. */
	public get IsCastRangeFake(): boolean
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
	public GetBaseCastRangeForLevel(level: number): number
	/** The jump and the rift's radius round where it lands. */
	public ReachOf(_target: Unit): number
	/**
	 * A target within reach (`ReachOf`) is cast at from where Puck stands - the jump takes him in;
	 * a target farther, as any cast at a point: a walk into range.
	 */
	public GetCastTimeline(target: Unit | Vector3, options?: ICastTimelineOptions, out?: CastTimeline): CastTimeline
	/** Puck jumps to the point. */
	public get MovesCaster(): boolean
	/** The jump toward `toward`, `CastRange` at most, at once; none while Puck is rooted or tethered. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
