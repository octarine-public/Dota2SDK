// AUTO-GENERATED - do not edit.
/** How a path query treats the grid; every field defaults from `unit` when one is given. */
interface IPathOptions {
	/** The unit the query is for: its hull, flight and collision state fill the defaults. */
	readonly unit?: INavAgent
	/**
	 * The hull's radius in world units: a cell is passable on foot only with that much room
	 * around it. The unit's `HullRadius`, else 0.
	 */
	readonly hullRadius?: number
	/**
	 * Whether the walker flies: trees and unwalkable ground do not block it, movement blockers
	 * do. The unit's `FliesForPathing`, else false.
	 */
	readonly flying?: boolean
	/**
	 * Whether the walker walks through trees: they do not block it and its hull needs no room,
	 * though the sector portals its long routes hop through still open only between trees, as
	 * on the server. The unit's `PathsThroughTrees`, else false.
	 */
	readonly throughTrees?: boolean
	/** Whether cells other units stand in are impassable; off for flying and phased units. */
	readonly avoidUnits?: boolean
	/** Search radius around the start, in world units. */
	readonly maxDistance?: number
	/**
	 * Move speed, the unit's by default: a re-planning unit plans again every two seconds of
	 * walking, so the speed decides where each planned stretch ends.
	 */
	readonly speed?: number
	/**
	 * Whether the route is planned again every two seconds of walking from wherever the unit
	 * stands, as the server does for player-controlled units; other units keep their route.
	 * Defaults from the unit, on without one.
	 */
	readonly replans?: boolean
}
/** A reachability query: a path query plus the turn the unit has to make before its first step. */
interface IReachableOptions extends IPathOptions {
	/** Seconds the unit needs to face a direction `angle` radians away from its current heading. */
	readonly turnCost?: (angle: number) => number
	/**
	 * Current heading in radians; required for `turnCost` to apply. Also breaks ties: among
	 * spots as near as the nearest within the grid's distortion, the one needing the smallest
	 * turn wins.
	 */
	readonly heading?: number
}
/** A spot a reachability search found, with the seconds the walk there takes, the turn before the first step included. */
interface IReachableSpot {
	/** The centre of the cell found, with the terrain height. */
	readonly Position: Vector3
	/** Seconds the walk to `Position` takes at the search's speed, the first turn included. */
	readonly Time: number
}
/**
 * Path queries over the map grid: routes, reachable regions, times to reach and grid line of
 * sight. Units answer the same questions about themselves through `Unit.FindPath` and its kin.
 */
interface CPathfinder {
	/**
	 * Circles and lines a script marks as obstacles, and the quickest free spot around a unit
	 * among them; the path queries here do not read them. Emptied when the game ends.
	 */
	readonly ObstacleManager: ObstacleManager
	/**
	 * The passability grid every query here runs on. Let go of when the game ends and built
	 * again from the next map grid.
	 */
	readonly NavGrid: NavGrid
	/** The map's currents that speed a walker going their way, as the game showed them this match. */
	readonly PathSpeed: PathSpeedMap
	/**
	 * Milliseconds `FindPath` and `ShortestPath` spent this game tick, for a caller to keep its
	 * searches within a budget (`ICastTimelineOptions.searchBudget`).
	 */
	get TickSearchTime(): number
	/**
	 * The route the server walks a unit ordered from `from` to `to`, its corners as world points
	 * with terrain height; `undefined` when no line of cells the walker can stand in joins them,
	 * other units aside (`NavGrid.Connected`). A goal inside an obstacle is moved to the nearest
	 * passable cell within three cells. The route is the walk, not the shortest way: the way back
	 * may run elsewhere (`ShortestPath`).
	 * @example
	 * const path = PathfinderSDK.FindPath(hero.Position, target, { unit: hero })
	 */
	FindPath(from: Vector3, to: Vector3, options?: IPathOptions): Nullable<Path>
	/**
	 * The shortest way a walker has between `from` and `to`, the same from either end: straight
	 * where every cell between lets it through, else turning at the corners of the cells that do
	 * not. `undefined` when it does not get there within `options.maxDistance`; a goal inside an
	 * obstacle is moved as `FindPath` moves it. Meant for ways of some dozens of cells: the work
	 * grows with the square of the corners near the way.
	 * @example
	 * const way = PathfinderSDK.ShortestPath(hero.Position, spot, { unit: hero, maxDistance: 1200 })
	 */
	ShortestPath(from: Vector3, to: Vector3, options?: IPathOptions): Nullable<Path>
	/**
	 * Every cell reachable from `from` within `time` seconds at `speed`, with arrival times; a cell
	 * counts as reached when any point of it is in reach (`ReachableRegion.Budget`).
	 * @example
	 * const region = PathfinderSDK.Reachable(enemy.Position, 0.6, enemy.MoveSpeed, { unit: enemy })
	 */
	Reachable(from: Vector3, time: number, speed: number, options?: IReachableOptions): ReachableRegion
	/** Seconds of walking at `speed` along the route to `to`; `Infinity` without a route. */
	TimeToReach(from: Vector3, to: Vector3, speed: number, options?: IPathOptions): number
	/**
	 * Where a unit set down at `position` stands: there when the ground lets it, else the middle of
	 * the nearest cell it can stand on within `options.maxDistance` - where the game puts a unit a
	 * leap brings down on a cliff or among trees; none when no such cell is that near.
	 * @example
	 * const lands = PathfinderSDK.Standable(leap.End, { unit: slark, maxDistance: 700 })
	 */
	Standable(position: Vector3, options?: IPathOptions): Nullable<Vector3>
	/** True when a unit can walk straight from `from` to `to` without touching an obstacle. */
	IsLineClear(from: Vector3, to: Vector3, options?: IPathOptions): boolean
	/**
	 * The nearest cell centre by travel within the budget that satisfies `accept`, with the
	 * seconds the walk there takes; the answer to "where is the closest safe spot". Spots
	 * whose travel is within the grid's octile distortion of the nearest count as equally
	 * near, and among those the one needing the smallest turn from `heading` wins, so a unit
	 * steps aside rather than turning around for a spot no closer.
	 * @example
	 * const spot = PathfinderSDK.NearestReachable(hero.Position, 0.5, hero.MoveSpeed, p => !danger.Contains(p), { unit: hero })
	 */
	NearestReachable(from: Vector3, time: number, speed: number, accept: (position: Vector3) => boolean, options?: IReachableOptions): Nullable<IReachableSpot>
}
/** Path queries over the current map's grid; `Unit.FindPath` and its kin go through it. */
declare const PathfinderSDK: CPathfinder
