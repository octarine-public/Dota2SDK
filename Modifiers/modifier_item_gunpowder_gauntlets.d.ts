// AUTO-GENERATED - do not edit.
/**
 * Gunpowder Gauntlet: the first attack begun off its cooldown deals `bonus_damage` magical damage
 * more, and `splash_pct` percent of the attack's damage and of that bonus to the enemies within
 * `splash_radius` of its target.
 */
declare class modifier_item_gunpowder_gauntlets extends Modifier {
	/** Whether it is ready depends on the attacks before. */
	public get CountsHits(): boolean
	/** Its splash on `victim`: the share of the attack physical, that of the bonus magical; none from an illusion. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
