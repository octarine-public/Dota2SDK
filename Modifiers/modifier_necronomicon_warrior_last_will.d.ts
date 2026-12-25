// AUTO-GENERATED - do not edit.
/** The Necronomicon Warrior's Last Will: whoever kills it takes `explosion` magical damage at once, however far. */
declare class modifier_necronomicon_warrior_last_will extends Modifier {
	/**
	 * The blow back at `victim` with its first hit or tick on the warrior that may kill it: sure when
	 * it kills at the lowest rolls with the warrior alive till then at the highest. None while the
	 * warrior is broken.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
