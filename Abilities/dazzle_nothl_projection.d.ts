// AUTO-GENERATED - do not edit.
/**
 * Nothl Projection: Dazzle's soul flies to the point cast at, `initial_travel_speed`, stunned on
 * its way, and fights there invulnerable for up to `max_duration` while his body lies stunned. The
 * soul carries his spells and items cooled down as his stood at the cast. Its spells cool apart
 * from his: one the soul casts is ready for him when he is back. Its items' cooldowns come back to
 * him with it.
 */
declare class dazzle_nothl_projection extends Ability {
	/** Seconds from the cast before the soul can be called back. */
	public get MinDuration(): number
	/** Seconds the soul flies back once called or out of time: Dazzle lies stunned until then. */
	public get ReturnTime(): number
}
