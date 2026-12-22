// AUTO-GENERATED - do not edit.
/**
 * Aghanim's Crystal Attack: a pulse round him as his cast point ends, taking a share of the health
 * of the units within `pulse_radius`, and crystals lobbed at points, each bursting on the units
 * within `explosion_radius` as it comes down. The pulse reaches `PredictionSDK.Threats` as the
 * circle round him, each crystal as the circle it lands on from its launch.
 */
declare class dark_carnival_aghanim_crystal_attack extends Ability {
	public get SkillShotType(): ESkillShotType
	/** A crystal harms no one on its way. */
	public CarriesLanding(_speed: number): boolean
	/** A crystal's. */
	public GetBaseAOERadiusForLevel(level: number): number
	/** A crystal's. */
	public GetBaseDamageForLevel(level: number): number
	/** The pulse round him as the cast point ends. */
	public GetShapeTimeline(input: PredictionInput): IShapeTimeline
}
