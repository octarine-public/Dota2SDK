// AUTO-GENERATED - do not edit.
/**
 * Electromagnetic Repulsion on Disruptor: once the damage he takes from within `effect_radius`
 * comes to `damage_threshold`, he strikes every enemy that near for `damage_per_int` of his
 * intelligence and pushes them off, once a cooldown. The count is lost after
 * `damage_reset_interval` seconds without such damage.
 */
declare class modifier_disruptor_electromagnetic_repulsion_passive extends Modifier {
	/** Notes `damage` the unit of index `victim` took from that of index `attacker`. */
	public static Hurt(victim: number, attacker: number, damage: number): void
	/** The strike at `victim` within `effect_radius`, as the hurts on their way to him fill the count. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
