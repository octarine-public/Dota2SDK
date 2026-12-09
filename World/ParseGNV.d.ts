// AUTO-GENERATED - do not edit.
/**
 * The navigation grid of the `.gnv` files of the map and of the maps its spawn groups place: per
 * square cell one byte, bit `n` set for each `GridNavCellFlags` value `n` it has; a cell's centre
 * is `Offset` plus its grid position times `EdgeSize`. `MovementBlocker` is also set on the cells
 * a `func_dota_nav_blocker` of the placed maps covers part of from above, on each tile a Dark
 * Carnival match blocks (squares of 512 units from -16384) and on the four cells meeting at each
 * obstruction blocking every team.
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
 * The navigation grid of the maps the loaded spawn groups place into the world, the server's own
 * map among them, each read from its `.gnv`, turned and moved where its spawn group places it.
 * The map's own is there from its server info on, the others from the data update after they
 * load. `undefined` before that, after the game ends, and while none has a `.gnv` that parses.
 * A new object whenever a map is placed or taken out.
 */
declare let GridNav: Nullable<CGridNav>
