// AUTO-GENERATED - do not edit.
/** Great Cleave on Sven: his attacks hit the enemies in front of him beside the one he swings at. */
declare class modifier_sven_great_cleave extends Modifier {
	/**
	 * The cleaves of Sven's swings at another unit that catch `victim` within `horizon` seconds
	 * (`Unit.CleaveBlows`), `great_cleave_damage` percent of his attack; none while he is broken.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
