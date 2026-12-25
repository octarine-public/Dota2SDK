// AUTO-GENERATED - do not edit.
/**
 * Time Lock on Faceless Void: a bash on a `chance_pct` chance of each attack, `duration` long on a
 * hero and `duration_creep` on a creep, and `delay` after it a second attack with `bonus_damage` of
 * the ability's type beside it.
 */
declare class modifier_faceless_void_time_lock extends Modifier {
	/** A chance bash counts as it may; none while Faceless Void is broken. */
	public SwingStun(target: Unit): number
	/** Seconds the bash holds `target` for, before its status resistance. */
	public StunOf(target: Unit): number
	/** The second attack each of his attacks landing on `victim` may bring, at the highest roll. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/**
	 * Adds to `out` the second attack of a bash of `victim` at the game time `bashed`, if within
	 * `horizon` seconds: sure, or of the chance `chance`.
	 */
	public Repeat(victim: Unit, bashed: number, horizon: number, out: IncomingDamageEntry[], chance?: number): void
}
