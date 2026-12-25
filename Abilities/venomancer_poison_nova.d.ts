// AUTO-GENERATED - do not edit.
/**
 * Poison Nova: a ring of poison that spreads out of its caster and burns every enemy it gets to for
 * `duration`, `damage_base` and `hp_damage` percent of its maximum health a second, leaving it 1
 * health at least.
 */
declare class venomancer_poison_nova extends Ability {
	/** Its nova spreads out of the caster at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** The first tick comes as the ring gets to the unit, the last as the poison ends. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseSpeedForLevel(level: number): number
}
