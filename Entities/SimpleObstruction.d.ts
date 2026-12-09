// AUTO-GENERATED - do not edit.
/**
 * An obstruction the server places on the navigation grid, such as one of the row that closes a
 * Dark Carnival door. One that blocks the movement of every team ({@link IsBlocking}) blocks the
 * four `GridNav` cells meeting at the cell corner it stands on, so paths go round it; one that
 * blocks a single team leaves the grid as it is.
 */
declare class SimpleObstruction extends Entity {
	/** Whether the obstruction is on; one that is off blocks nothing. */
	public readonly IsEnabled: boolean
	/** Whether it blocks movement while it is on. */
	public readonly BlocksMovement: boolean
	/** Whether it blocks vision while it is on. */
	public readonly BlocksVision: boolean
	/** The team whose movement it blocks, or -1 for every team. */
	public readonly TeamBlocked: Team | -1
	/** Whether it blocks the movement of every team: it is on, blocks movement and names no team. */
	public get IsBlocking(): boolean
}
