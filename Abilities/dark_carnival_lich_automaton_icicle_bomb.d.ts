// AUTO-GENERATED - do not edit.
/**
 * The Lich Automaton's Icicle Bomb: a bomb thrown at the point bursts there `explosion_radius`
 * across, then `icicle_count` icicles fly out of it every way. The bomb reaches
 * `PredictionSDK.Threats` as the circle it bursts on as it lands; the icicles fly as those of his
 * Icicle and reach it as its lines.
 */
declare class dark_carnival_lich_automaton_icicle_bomb extends Ability {
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	/** The bomb flies to the point at `projectile_speed`; it bursts as it lands. */
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
