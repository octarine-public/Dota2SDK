// AUTO-GENERATED - do not edit.
/** Angle math: `AngleDiff`, the shortest signed difference between two yaw angles. */
declare namespace MathSDK {
	/**
	 * Shortest signed difference between two yaw angles, in degrees, from -180 to 180: a half turn
	 * comes out as 180 or -180 depending on the order of the two angles.
	 * @example
	 * AngleDiff(350, 10) // -20
	 */
	function AngleDiff(destAngle: number, srcAngle: number): number
}
