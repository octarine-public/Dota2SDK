// AUTO-GENERATED - do not edit.
/** What a position estimate may leave out. */
interface IMovementOptions {
	/** Predict as if the unit's own move order were unknown, the way an enemy is predicted. */
	readonly ignoreDestination?: boolean
	/**
	 * Predict where an effect aimed at the unit is to go rather than where the unit is: a unit up
	 * in a lift at the spot it comes down on (`Motion.AimAt`).
	 */
	readonly aim?: boolean
}
/** Where a unit is expected to be after a delay, and how much that estimate is worth. */
declare class MovementPrediction {
	/** Where the unit is expected to be `Time` seconds from when the estimate was made. */
	public readonly Position: Vector3
	/** The velocity the estimate assumed, in units per second. */
	public readonly Velocity: Vector3
	/** Seconds ahead the estimate is for. */
	public Time: number
	/**
	 * What the estimate rests on, and so how far to trust it: a known motion or order, a walk
	 * straight or turning, a unit that stands, or one out of sight (`EMovementConfidence`).
	 */
	public Confidence: EMovementConfidence
}
