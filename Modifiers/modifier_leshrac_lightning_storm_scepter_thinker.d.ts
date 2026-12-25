// AUTO-GENERATED - do not edit.
/**
 * The talent of Pulse Nova: while it is on, a single bolt of Lightning Storm every
 * `NovaBoltInterval` at a random unit in its radius, a hero first.
 */
declare class modifier_leshrac_lightning_storm_scepter_thinker extends Modifier {
	/**
	 * Notes a hurt of the ability `inflictor` dealt by the unit of index `attacker`: a bolt of his,
	 * unless a cast of the storm still jumps.
	 */
	public static Struck(attacker: number, inflictor: number): void
	/**
	 * The bolts at `victim` in the nova's radius, `NovaBoltInterval` from the last one on, each at him
	 * only by chance while other heroes stand there. Once a bolt due did not show, when the next
	 * comes is not known, and they count at the highest roll alone.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
