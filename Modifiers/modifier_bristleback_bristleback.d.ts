// AUTO-GENERATED - do not edit.
/**
 * Bristleback: damage from behind and from the side falls short on its bearer, and each
 * `quill_release_threshold` of damage from behind releases a Quill Spray of his level round him.
 */
declare class modifier_bristleback_bristleback extends Modifier {
	/**
	 * The sprays the hurts on its bearer from behind (`Unit.HurtsAhead`) release at `victim`, one
	 * each `quill_release_threshold`; none of an illusion.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
