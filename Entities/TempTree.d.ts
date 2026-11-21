// AUTO-GENERATED - do not edit.
/**
 * A temporary tree, which the game grows during play rather than one of the map's (`Tree`). The
 * SDK marks its cell as a tree on `GridNav` while it stands.
 */
declare class TempTree extends Entity {
	/**
	 * The center of a circle of trees, as the server sends it with this tree; a zero vector until
	 * it does.
	 */
	public readonly CircleCenter: Vector3
	/** Whether the server flags the tree a mango tree. */
	public readonly IsMangoTree: boolean
	/**
	 * The ID an order at the tree names it by: its entity index plus the count of the map's
	 * trees, as the SDK held it when the tree was created.
	 */
	public readonly BinaryID: number
	/** Always true: a temporary tree stands as long as it exists. */
	public get IsAlive(): boolean
	/** A fixed 128, whatever the model. */
	public get RingRadius(): number
	/**
	 * As `Entity.OnModelUpdated`, with the placeholder {@link BoundingBox} made 300 units high;
	 * the model's own bounds replace it once the model has loaded.
	 */
	public OnModelUpdated(): void
}
