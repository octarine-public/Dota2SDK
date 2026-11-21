// AUTO-GENERATED - do not edit.
/**
 * Obstacles by id: each its shape, its position (a line's start, a circle's centre), its end
 * ((0, 0, 0) when added without one) and its radius.
 */
type MapObstacle = Map<number, [EObstacleType, Vector3, Vector3, number]>
/**
 * Circles and lines a script marks as obstacles, and the quickest free spot around a unit among
 * them (`GetBestPosition`). Reached as `PathfinderSDK.ObstacleManager`, which empties it when a
 * game ends; the path queries of `PathfinderSDK` do not read it.
 */
interface ObstacleManager {
	/** The obstacles by the id `AddObstacle` gave them. */
	readonly Obstacles: MapObstacle
	/**
	 * Adds an obstacle and returns its id: a line from `position` to `end`, `radius` wide on each
	 * side, when an end is given, else a circle of `radius` round `position`; `obstacleType` sets
	 * the shape instead. The vectors are kept as given, not copied. Ids count up from 1.
	 */
	AddObstacle(position: Vector3, radius: number, end?: Vector3, obstacleType?: EObstacleType): number
	/**
	 * The spot near `position`, at ground height, that no obstacle covers with `hullRadius` added
	 * and that takes least time: tried every 24 units out to 288 in 8 directions 45° apart from
	 * `rotationRad`, each ending at the first tree, unwalkable cell or blocker unless `flying`. The
	 * time is the walk at `speed` and the turn before it, as the game turns a unit of `turnRate`
	 * toward a walk (`Unit.TurnTimeForAngle`). An invalid vector when `speed` is 0 or none is
	 * free; throws with no grid.
	 */
	GetBestPosition(position: Vector3, rotationRad: number, speed: number, turnRate: number, hullRadius: number, flying: boolean): Vector3
	/** Removes the obstacle `AddObstacle` gave `obstacleId`; nothing when there is none. */
	DeleteObstacle(obstacleId: number): void
	/** Removes every obstacle and starts the ids from 1 again. */
	ClearObstacles(): void
}
