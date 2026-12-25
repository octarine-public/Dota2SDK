// AUTO-GENERATED - do not edit.
/**
 * Splash Attack, an Ancient Black Dragon's: each of its attacks deals `damage_percent` percent of
 * its damage to the other enemies within `range` of the unit it hits.
 */
declare class modifier_black_dragon_splash_attack extends Modifier {
	/** The splashes of its swings at another unit that reach `victim`; none under Break. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
