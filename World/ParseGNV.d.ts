// AUTO-GENERATED - do not edit.
/**
 * The map's navigation grid, read from the map's `.gnv` file: for each square cell, one byte
 * whose bit `n` is set for each `GridNavCellFlags` value `n` the cell has. A cell's centre in the
 * world is `Offset` plus its grid position times `EdgeSize`.
 */
interface CGridNav {
	/** Side of a cell, in world units. */
	readonly EdgeSize: number
	/** World x and y of the centre of the cell at grid position (0, 0). */
	readonly Offset: Vector2
	/** Width and height of the grid, in cells. */
	readonly Size: Vector2
	/** Grid position of the first cell, the lowest x and y; positions run to {@link Max}. */
	readonly Min: Vector2
	/** Grid position of the last cell, the highest x and y: `Min + Size - 1`. */
	readonly Max: Vector2
	/** Grows whenever a cell flag changes, so a consumer can tell a stale copy of the grid from a fresh one. */
	Version: number
	/**
	 * The cell {@link UpdateUnitState} last marked for each unit it holds as blocking. Empty unless
	 * a script calls it: the SDK does not.
	 */
	readonly UnitGridPos: Map<INavUnit, Vector2>
	/**
	 * Whether `position` lies inside the grid's area shrunk by `buffer` on every side, by x and y;
	 * with the default half a cell, between the centres of the outermost cells.
	 */
	IsInWorld(position: Vector3, buffer?: number): boolean
	/**
	 * Whether a ground unit can stand at `position`: its cell is `Walkable` and has none of
	 * `Tree`, `UnitBlocking`, `MovementBlocker` and `InteractionBlocker`. False off the grid.
	 */
	IsTraversable(position: Vector3): boolean
	/**
	 * The flags of the cell `pos` is in: bit `n` set for each `GridNavCellFlags` value `n`. Not
	 * checked against the grid: off it, the flags of another cell, or 0 past the grid's ends.
	 * @example
	 * const isTree = GridNav?.GetCellFlagsForPos(pos).hasBit(GridNavCellFlags.Tree) ?? false
	 */
	GetCellFlagsForPos(pos: Vector3 | Vector2): number
	/** The flags of the cell at a grid position, as {@link GetCellFlagsForPos}. */
	GetCellFlagsForGridPos(gridPosX: number, gridPosY: number): number
	/**
	 * Grid position of the cell `pos` is in: `(pos - Offset) / EdgeSize` on x and y, rounded. Not
	 * clamped to the grid.
	 */
	GetGridPosForPos(pos: Vector3 | Vector2): Vector2
	/**
	 * The square from the grid position, rounded, times `EdgeSize` to `EdgeSize` further on x and
	 * y. `Offset` is not added: it covers the cell's world area only where `Offset` is half a cell.
	 */
	GetRectForGridPos(gridPosX: number, gridPosY: number): Rectangle
	/**
	 * Sets `UnitBlocking` on the cell `unit` stands in while it is valid, alive, visible and
	 * spawned, clears it otherwise, and clears the cell it was marked in before once it has left
	 * it. With `deleteUnit`, or for a unit without collision, only that earlier cell is cleared,
	 * and only once the unit has left it. Buildings are skipped. The SDK does not call it.
	 */
	UpdateUnitState(unit: INavUnit, deleteUnit: boolean): void
	/**
	 * Sets `Tree` on the cells `tree` covers while it is valid and alive, and clears it otherwise:
	 * a temporary tree's own cell, or a map tree's cell with the three one lower on x, y or both.
	 * The SDK calls it for every tree when the server's tree state changes, and for temporary trees
	 * and the trees of a world layer as they come and go.
	 */
	UpdateTreeState(tree: INavTree): void
}
/**
 * The navigation grid of the current map, read from `maps/<map>.gnv` when the server's info names
 * the map. `undefined` before that, after the game ends, and when the map has no such file or it
 * does not parse.
 */
declare let GridNav: Nullable<CGridNav>
