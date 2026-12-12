// AUTO-GENERATED - do not edit.
/**
 * Where a player stands in the tightrope sideshow (`DarkCarnivalTightRope.WalkerStates`), as the
 * game numbers it.
 */
declare const enum EDarkCarnivalTightRopeWalk {
	/** Not on a rope yet: the hero boards one by walking to its start. */
	Waiting = 0,
	/** On a rope (`modifier_dark_carnival_walking_tight_rope`). */
	Walking = 1,
	/** Past the far end (`modifier_dark_carnival_tight_rope_finished`). */
	Finished = 2,
	/**
	 * Knocked off, falling and being lifted back (`modifier_dark_carnival_tight_rope_death`, then
	 * `modifier_dark_carnival_tight_rope_reviving`); it costs one of `WalkerLives`.
	 */
	Fallen = 3,
	/** Out of `WalkerLives`, or out of time before the far end. */
	Out = 4
}
