// AUTO-GENERATED - do not edit.
/**
 * The tightrope sideshow's leap (`DarkCarnivalTightRope`): onto the neighbouring rope on the side
 * of the aimed point, level with that point along the rope, in {@link JumpDuration} seconds. The
 * hero turns to the point first.
 */
declare class dark_carnival_tight_rope_jump extends Ability {
	/**
	 * The ability's `jump_range`. A neighbouring rope farther aside than this is still reached.
	 */
	public get JumpRange(): number
	/** Seconds the leap takes. */
	public get JumpDuration(): number
}
