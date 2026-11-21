// AUTO-GENERATED - do not edit.
/**
 * Heart of Tarrasque's passive: health regeneration of `hp_regen` percent of its parent's maximum
 * health, and of `missing_health_regen` percent of the health it misses shared among the Hearts on
 * it.
 */
declare class modifier_item_heart extends Modifier {
	public get IsPurgable(): boolean
	public HealthRegenWith(health: number, maxHealth: number): number
}
