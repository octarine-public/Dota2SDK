// AUTO-GENERATED - do not edit.
/**
 * One of the map's trees. The server sends none: the SDK builds them from the map's files when a
 * layer of trees is shown (`WorldLayerVisibilityChanged`), and deletes them when it is hidden.
 */
declare class Tree extends Entity {
	public readonly Index: number
	/**
	 * Which of the map's trees stand, as the server last sent it: one bit per {@link BinaryID}
	 * in 64-bit words, set for a standing tree. Empty until it arrives, and again on a new
	 * connection.
	 */
	public static TreeActiveMask: bigint[]
	/**
	 * The tree's ID in the map's tree data: its bit in {@link TreeActiveMask}, and what an order
	 * at the tree names it by.
	 */
	public BinaryID: number
	/**
	 * Whether the tree stands: its bit in {@link TreeActiveMask} is set. False while the mask
	 * holds no bit for it.
	 */
	public get IsAlive(): boolean
	/** {@link BinaryID} shifted left one bit, plus 1. */
	public get CustomNativeID(): number
	/** Ignored: setting it changes nothing, and it reads `undefined`. */
	public set CustomDrawColor(_: Nullable<[Color, RenderMode]>)
	/** A fixed 128, whatever the model. */
	public get RingRadius(): number
	/**
	 * As `Entity.OnModelUpdated`, with the placeholder {@link BoundingBox} made 320 units high;
	 * the model's own bounds replace it once the model has loaded.
	 */
	public OnModelUpdated(): void
}
