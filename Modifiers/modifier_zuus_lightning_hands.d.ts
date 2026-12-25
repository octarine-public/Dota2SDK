// AUTO-GENERATED - do not edit.
/**
 * Lightning Hands: each attack of Zeus throws an Arc Lightning of `arc_lightning_damage_pct` percent
 * of its damage at the unit it hits, which jumps on to the enemies around like the spell's.
 */
declare class modifier_zuus_lightning_hands extends Modifier {
	public get ForceVisible(): boolean
	public PostDataUpdate(): void
	/** The arc's jump to `victim` from the unit he attacks beside it, as each attack lands, and Static Field's shock with it. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
