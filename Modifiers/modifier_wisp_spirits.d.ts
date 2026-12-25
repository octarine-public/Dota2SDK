// AUTO-GENERATED - do not edit.
/**
 * Spirits round Io: a spirit that comes within `hero_hit_radius` of an enemy hero bursts, dealing
 * `hero_damage` to each enemy hero within `explode_radius` of it.
 */
declare class modifier_wisp_spirits extends Modifier {
	/** The bursts of his spirits that reach `victim`, by the way each goes round where Io stands now. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
