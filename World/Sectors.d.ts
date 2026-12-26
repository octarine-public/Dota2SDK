// AUTO-GENERATED - do not edit.
/**
 * The sector graph of the server's long pather, which hops through its portals, as a rule once
 * its cost from the start reaches three hundred, thirty straight cells. The grid is cut into
 * 16x16 sectors, with a portal for every run of open cells along a sector edge facing open cells
 * across it and the walking cost inside a sector between any two of its portals' midpoints, from
 * the static grid's walkable and tree bits alone. Sectors sit on multiples of sixteen in the
 * grid's own coordinates, so on a map whose minimum is not one the first ones are cut short.
 */
interface SectorGraph {
	/** Sectors along the grid's x, those cut short at its edges included. */
	SectorsX: number
	/** Sectors along the grid's y, those cut short at its edges included. */
	SectorsY: number
	/** Number of portals; a portal's index runs from 0 below it. */
	PortalCount: number
	/** Sector index of each portal. */
	PortalSector: Int32Array
	/** Edge of each portal: 0 north, 1 east, 2 south, 3 west. */
	PortalEdge: Uint8Array
	/** Cell at the midpoint of each portal, on the sector's own edge. */
	PortalMid: Int32Array
	/** The cost per changed step axis the portal costs were walked with. */
	get DirectionCost(): number
	/** Sector index of a cell. */
	SectorOf(cell: number): number
	/** The portal of `sector` on `edge` that contains the cell `(x, y)`, or `NoPortal`. */
	PortalAt(sector: number, edge: number, x: number, y: number): number
	/** First index into the connection lists of `portal`. */
	ConnectionStart(portal: number): number
	/**
	 * One past the last index into the connection lists of `portal`. The first question about a
	 * sector walks it: ask for the end before reading a connection.
	 */
	ConnectionEnd(portal: number): number
	/** Walking cost from the portal to the connection's target portal, in server cost units. */
	ConnectionCost(index: number): number
	/** Target portal of a connection, on the same sector. */
	ConnectionTarget(index: number): number
	/** Lets go of the map's sectors and portals; `Build` makes them again for the next map grid. */
	Release(): void
	/**
	 * Rebuilds the graph for a grid of `width` by `height` cells whose `passable` byte is
	 * non-zero on open cells and whose first cell has the grid coordinates `(minX, minY)`;
	 * `directionCost` is what the server adds per axis whose step direction changes.
	 */
	Build(width: number, height: number, passable: Uint8Array, directionCost: number, minX: number, minY: number): void
	/**
	 * Brings the graph up to date after `cells` of the `passable` grid it was built from changed,
	 * rebuilding only the sectors that read them: the sector a cell lies in, and the neighbour
	 * whose edge portals look across at it. The result is the one a whole {@link Build} gives.
	 * A `directionCost` other than the one the graph was built with rebuilds every sector.
	 * @example
	 * sectors.Update(open, [treeCell], ConVarsSDK.GetInt(DirectionCostConvar, 1))
	 */
	Update(passable: Uint8Array, cells: readonly number[], directionCost: number): void
}
