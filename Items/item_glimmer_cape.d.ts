// AUTO-GENERATED - do not edit.
declare class item_glimmer_cape extends Item {
	/** Its fade keeps `barrier_block` magical damage off the unit it is cast at. */
	public BarrierOn(_target: Unit): number
	public get BarrierType(): DAMAGE_TYPES
	/** Its fade and its barrier stand `duration`. */
	public GuardDuration(_target: Unit): number
	public get IsInvisibility(): boolean
	/** The unit it is cast at fades `initial_fade_delay` after the cast. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** The unit is hidden a tick past the fade's end at the soonest. */
	public get StateDelay(): number
	/** Its fade goes on for one more look of the game at times, three ticks. */
	public get FadeLag(): number
	/**
	 * Seconds from an order now to the end of its cast point (`CastDelay`), with no turn first,
	 * whatever `unit` is.
	 */
	public GetCastDelay(_unit?: Unit | Vector3, _movement?: boolean, _directionalMovement?: boolean, _currentTurnRate?: boolean): number
}
