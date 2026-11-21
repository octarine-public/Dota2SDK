// AUTO-GENERATED - do not edit.
/**
 * A displacement the unit does not walk: its start, end and timing are known, so its position at
 * any moment is exact rather than predicted.
 */
declare abstract class Motion {
	/** The sort of motion: a teleport, a knockback, a dash, a pull, a lift, a tow, a carry. */
	public readonly Kind: EMotionKind
	/** Game time the motion begins. */
	public readonly StartTime: number
	/** Game time the motion ends, leaving the unit at `EndPosition`. */
	public readonly EndTime: number
	/** A motion of `Kind` from the game time `StartTime` to `EndTime`. */
	constructor(
	/** The sort of motion: a teleport, a knockback, a dash, a pull, a lift, a tow, a carry. */
	Kind: EMotionKind, 
	/** Game time the motion begins. */
	StartTime: number, 
	/** Game time the motion ends, leaving the unit at `EndPosition`. */
	EndTime: number)
	/** Seconds the motion takes. */
	public get Duration(): number
	/** True while the motion is still going on at `time`. */
	public IsActiveAt(time: number): boolean
	/** Where the unit is once the motion ends. */
	public abstract get EndPosition(): Vector3
	/**
	 * The facing, in radians, the motion sets the unit down with; none when it leaves the unit
	 * facing as it turns.
	 */
	public get EndRotation(): Nullable<number>
	/** Where the unit is at `time`, written into `out`. */
	public abstract PositionAt(time: number, out?: Vector3): Vector3
	/**
	 * Where an effect aimed at the unit at `time` is to go, written into `out`: where the unit is,
	 * for most motions.
	 */
	public AimAt(time: number, out?: Vector3): Vector3
}
/** Straight travel from `Start` to `End` at constant speed over the motion's duration. */
declare class LinearMotion extends Motion {
	/** Where the travel starts; the unit is there until `StartTime`. */
	public readonly Start: Vector3
	/** Where the travel ends at `EndTime`. */
	public readonly End: Vector3
	/** Travel of `kind` from `Start` at the game time `startTime` to `End` at `endTime`. */
	constructor(kind: EMotionKind, startTime: number, endTime: number, 
	/** Where the travel starts; the unit is there until `StartTime`. */
	Start: Vector3, 
	/** Where the travel ends at `EndTime`. */
	End: Vector3)
	/**
	 * The motion a modifier reveals: the game applies its first tick in the tick the modifier
	 * appears, so the unit seen at `position` at `seenAt` is already one tick into a travel of
	 * `length` units along the unit vector `direction` over `duration` seconds.
	 */
	public static Observed(kind: EMotionKind, seenAt: number, position: Vector3, direction: Vector3, length: number, duration: number): LinearMotion
	/**
	 * The leap a modifier reveals by its first step, taken in the tick it appears: the unit seen at
	 * `at` at `seenAt`, a tick after it stood at `before`, going on that way `length` in all at
	 * `speed` - the way read off the step, which the networked facing only rounds. None without a
	 * step to read.
	 */
	public static FromFirstStep(kind: EMotionKind, seenAt: number, before: Nullable<Vector3>, at: Vector3, length: number, speed: number, land?: (end: Vector3) => Nullable<Vector3>): Nullable<LinearMotion>
	public get EndPosition(): Vector3
	public PositionAt(time: number, out?: Vector3): Vector3
}
/** Standing at `Start` until `EndTime`, then being at `End`: a teleport. */
declare class TeleportMotion extends Motion {
	/** Where the unit stands until `EndTime`. */
	public readonly Start: Vector3
	/** Where the teleport sets the unit at `EndTime`. */
	public readonly End: Vector3
	/** A teleport begun at the game time `startTime` that moves the unit to `End` at `endTime`. */
	constructor(startTime: number, endTime: number, 
	/** Where the unit stands until `EndTime`. */
	Start: Vector3, 
	/** Where the teleport sets the unit at `EndTime`. */
	End: Vector3)
	public get EndPosition(): Vector3
	public PositionAt(time: number, out?: Vector3): Vector3
}
/**
 * A push that keeps its speed, then slows evenly: `Speed` along the unit vector `Direction` until
 * `CruiseEnd`, then down to `EndSpeed` by the motion's end. Deafening Blast's knockback goes so.
 */
interface CoastingMotion extends Motion {
	/** Where the push takes the unit from at `StartTime`. */
	readonly Start: Vector3
	/** The unit vector the push carries the unit along. */
	readonly Direction: Vector3
	/** Units per second the push carries the unit at until `CruiseEnd`. */
	readonly Speed: number
	/** Game time the push starts slowing down. */
	readonly CruiseEnd: number
	/** Units per second the push has slowed to by `EndTime`. */
	readonly EndSpeed: number
	get EndPosition(): Vector3
	/** Units travelled from `Start` by the game time `time`. */
	DistanceAt(time: number): number
	PositionAt(time: number, out?: Vector3): Vector3
}
