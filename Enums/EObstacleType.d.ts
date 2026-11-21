// AUTO-GENERATED - do not edit.
/**
 * The shape of an obstacle in `PathfinderSDK.ObstacleManager`: a line from its position to its
 * end, or a circle round its position. `AddObstacle` takes one; without it, a `Line` when given
 * an end, else a `Circle`.
 */
type EObstacleType = EObstacleType.Line | EObstacleType.Circle
declare namespace EObstacleType {
	type Line = 0
	type Circle = 1
}
