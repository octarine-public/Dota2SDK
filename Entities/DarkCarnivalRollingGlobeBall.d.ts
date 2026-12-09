// AUTO-GENERATED - do not edit.
/** A ball of the Dark Carnival's rolling globe sideshow (`DarkCarnivalRollingGlobe`). */
declare class DarkCarnivalRollingGlobeBall extends Entity {
	/** The ball's radius. */
	public readonly Radius: number
	/** Where the ball rests. */
	public readonly RestPosition: Vector3
	/** The handle of the hero riding it. */
	public readonly RiderHandle: number
	/** The velocity of its last tumble. */
	public readonly TumbleVelocity: Vector3
	/** The game time its last tumble began. */
	public readonly TumbleStartTime: number
	/** How long its last tumble lasts, in seconds. */
	public readonly TumbleDuration: number
	/** The depth of its last tumble. */
	public readonly TumbleDepth: number
	/** The hero {@link RiderHandle} names; `undefined` while it names none on this client. */
	public get Rider(): Nullable<Unit>
}
