// AUTO-GENERATED - do not edit.
/**
 * The pie catapult's Pie Launch: a pie lobbed at the point at `projectile_speed`, landing on the
 * units within `radius` of it. It reaches `PredictionSDK.Threats` as that circle, guessed from the
 * catapult's facing in its cast point, then where its particle shows the pie flies.
 */
declare class pie_catapult_pie_launch extends Ability {
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** `attack_damage_pct` percent of its attack damage. */
	public GetRawDamage(): number
}
