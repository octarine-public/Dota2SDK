// AUTO-GENERATED - do not edit.
/**
 * The plague ward's Venomous Gale: a gale `radius` wide flying at `speed` toward the point. It
 * reaches `PredictionSDK.Threats` as a line, from the cast on.
 */
declare class dark_carnival_morphling_automaton_venomancer_venomous_gale extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** `tick_damage` every `tick_interval` for `duration` on the units the gale strikes. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
