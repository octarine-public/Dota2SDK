// AUTO-GENERATED - do not edit.
/**
 * The Morphling boss's Scatterblast: a blast flying at `blast_speed` toward the point, widening
 * from `blast_width_initial` to `blast_width_end` across. It reaches `PredictionSDK.Threats` as
 * that cone, from his cast point on.
 */
declare class dark_carnival_morphling_automaton_snapfire_scatterblast extends Ability {
	public get EndRadius(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** `damage`, and `point_blank_dmg_bonus_pct` percent more on a unit within `point_blank_range` of him. */
	public GetRawDamage(target: Unit): number
}
