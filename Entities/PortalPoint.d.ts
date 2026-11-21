// AUTO-GENERATED - do not edit.
/**
 * A teleport the game remembers for the extra channel time of the ones after it: the server's
 * `CDOTA_TeleportTimerManager` keeps each scroll teleport of a team for 25 seconds from the cast
 * (`m_vecTrackedTeleports`: landing point, expiry, whether it went to an outpost).
 */
interface PortalPoint {
	/** Where the teleport set off from. */
	readonly StartPosition: Vector3
	/** Where the teleport lands; invalid while the SDK does not know it. */
	readonly EndPosition: Vector3
	/** True until the game ends. */
	IsValid: boolean
	/**
	 * Whether the teleport went to an outpost: the nearest standing building within 1600 of the
	 * landing point is one.
	 */
	IsOutpost: boolean
	/** The caster's team as the teleport was recorded; `Team.None` if the client lacked it. */
	Team: Team
	/**
	 * When the teleport stops adding channel time to later ones: 25 seconds after it was
	 * recorded, on the `GameState.RawGameTime` clock.
	 */
	RecentTime: number
	/** When the teleport was recorded, on the `GameState.RawGameTime` clock. */
	readonly CreateTime: number
	/**
	 * Whether later teleports leave this one out of their extra channel time. Such a point is
	 * dropped once the effect of its caster's teleport is gone.
	 */
	InternalSkipIteration: boolean
	/**
	 * Whether the SDK has filled in the landing point of this Nature's Prophet teleport and
	 * fired `UnitPortalChanged` for it.
	 */
	InternalSkipEmitNotify: boolean
	/** Whether {@link RecentTime} has passed, so the teleport adds no more channel time. */
	get IsExpired(): boolean
	/** The unit that cast the teleport; `undefined` while the client does not have it. */
	get Caster(): Nullable<Unit>
}
