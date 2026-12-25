// AUTO-GENERATED - do not edit.
/** Rip Tide on Naga Siren and on each of her illusions. */
declare class modifier_naga_siren_rip_tide_passive extends Modifier {
	public get IsPurgable(): boolean
	/**
	 * The waves within `horizon` seconds: every `hits`-th attack that Naga and her illusions land
	 * between them (`modifier_naga_riptide_counter` on her counts them all) has each of them deal
	 * `damage` within `radius` of itself, a unit hit once a wave. One of those seen tells for all.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
