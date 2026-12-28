// AUTO-GENERATED - do not edit.
declare class sandking_burrowstrike extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** It hurts as the unit comes down, `burrow_anim_time` after it was tossed up. */
	public get BlowLag(): number
	/** Not a unit it has tossed up already: what that one is still to take is `modifier_sandking_impale`'s. */
	public ReachesAt(target: Unit, time: number, pastBlock?: boolean): boolean
	/** Its cast moves its caster: Sand King burrows to the point. */
	public get MovesCaster(): boolean
	/** He comes up at the far end of the burrow, wherever he is set down meanwhile. */
	public get KeepsCourse(): boolean
	/** Cast to keep his course, it goes the way he faces, as far as it goes: the longest burrow. */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/** He keeps it till he comes up: the longest burrow at `burrow_speed` (`StatesSpotOf`). */
	public GuardDuration(_target: Unit): number
	/**
	 * The burrow cast from `from` at `toward`, starting at `landsAt`: Sand King stands where he cast it
	 * till he comes up at the point, its cast range that way at most, on the tick `burrow_speed` takes
	 * him there by.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
