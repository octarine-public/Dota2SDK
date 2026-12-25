// AUTO-GENERATED - do not edit.
/**
 * Miner's Slam, an Eimermole's: `pulse_count` blows of `damage`, `pulse_interval` apart from the
 * end of its cast point on, at the enemies within `radius` of the spot `radius` ahead of it.
 */
declare class eimermole_miners_slam extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** It lands ahead of the caster along its facing, wherever the point it was cast at lies. */
	public get SkillShotType(): ESkillShotType
	public get ThreatReach(): number
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
}
