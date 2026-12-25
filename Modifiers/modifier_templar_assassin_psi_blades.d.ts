// AUTO-GENERATED - do not edit.
/** Psi Blades on Templar Assassin: her attacks go on through the unit they hit onto those behind it. */
declare class modifier_templar_assassin_psi_blades extends Modifier {
	/**
	 * The spill of her attacks at another unit onto `victim` behind it (`SpillsOnto`), as each lands:
	 * `attack_spill_pct` percent of the attack, pure, with no spell amplification - and Meld's strike
	 * with the one that ends Meld.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
