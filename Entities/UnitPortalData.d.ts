// AUTO-GENERATED - do not edit.
/**
 * A teleport being channelled, as the SDK follows it from the game's effects and modifiers:
 * scrolls, travel boots, Keen Conveyance, Nature's Prophet's Teleportation and the twin gates.
 * `UnitPortalChanged` carries it once the SDK knows both of its ends, `UnitPortalDestroyed` as
 * it ends.
 */
declare class UnitPortalData {
	/**
	 * Whether the teleport is still going: false from `UnitPortalDestroyed` on, and for every
	 * teleport once the game ends.
	 */
	public IsValid: boolean
	/**
	 * Whether the teleport was cut short rather than completed, set before `UnitPortalDestroyed`
	 * fires. A caster that dies or is destroyed mid-channel leaves it false, except that a death
	 * at a twin gate counts as cut short.
	 */
	public IsCanceled: boolean
	/** Whether the teleport goes to an outpost: such teleports stack only with each other. */
	public IsOutpost: boolean
	/**
	 * Channel time in seconds, counted from when the SDK picked the teleport up, for a twin gate
	 * from the start of the channel: 3 unless the ability, the destination or earlier teleports
	 * nearby change it.
	 */
	public MaxDuration: number
	/**
	 * Name of the ability or item behind the teleport, made out from its effect and the caster's
	 * items and abilities; `item_tpscroll` when none of them points elsewhere.
	 */
	public AbilityName: string
	/**
	 * Where the teleport lands; invalid while the SDK does not know it. On a teleport onto a
	 * unit it follows that unit while both are alive.
	 */
	public readonly EndPosition: Vector3
	/**
	 * Where the teleport sets off from; invalid while the SDK does not know it. Moved to the
	 * caster's position whenever the caster comes into vision; for a twin gate it is the gate's.
	 */
	public readonly StartPosition: Vector3
	/** The unit channelling the teleport; `undefined` while the client does not have it. */
	public get Caster(): Nullable<Unit>
	/**
	 * The unit the teleport lands on, for a teleport onto a unit; `undefined` otherwise and while
	 * the client does not have that unit.
	 */
	public get Target(): Nullable<Unit>
	/** Seconds of the channel left, counted from the cast. */
	public get RemainingTime(): number
	/**
	 * Whether the game counts `point` towards this teleport's extra channel time: a teleport of
	 * the same team still remembered, landing within 1600 of this one in 2D (500 for an
	 * outpost), to an outpost exactly when this one goes to one.
	 */
	public IsValidPoint(point: PortalPoint): boolean
	/** The target and both ends of the teleport. The channel keeps the time it started at. */
	public UpdateData(entIndex: Nullable<number>, startPosition: Vector3, endPosition: Vector3): void
	/**
	 * Sets the channel time to `duration` and, unless `skipIteration`, adds what the game adds
	 * for the teleports in `pointsData` it counts ({@link IsValidPoint}): 2 seconds for the
	 * first and half a second for each one after it. `pointsData` must not hold this teleport's
	 * own point yet.
	 */
	public UpdateDuration(pointsData: PortalPoint[], skipIteration?: boolean, duration?: number): void
}
