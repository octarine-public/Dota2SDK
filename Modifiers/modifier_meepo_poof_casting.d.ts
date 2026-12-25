// AUTO-GENERATED - do not edit.
/** Poof's cast on a Meepo on its way to one of the Meepos, itself among them. */
declare class modifier_meepo_poof_casting extends Modifier {
	public get IsPurgable(): boolean
	/**
	 * The arrival's blow on `victim` standing by a Meepo of the same player as the cast ends, beside
	 * the blow it leaves with (a threat of `meepo_poof`). The game shows no destination: it counts
	 * at the highest roll alone.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
