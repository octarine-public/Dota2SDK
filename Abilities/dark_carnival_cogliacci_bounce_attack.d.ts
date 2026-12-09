// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's Bounce Attack: he throws balls that bounce and then roll on at `roll_speed`, each
 * landing within `impact_radius` of a marker the game shows until it lands, at a moment it does
 * not tell, and striking the enemies within `roll_radius` as it rolls over them. Each marker
 * reaches `PredictionSDK.Threats` as that circle, standing until the ball lands in it, and each
 * ball as its roll along the way it faces.
 */
declare class dark_carnival_cogliacci_bounce_attack extends Ability {
	/** The balls land where their markers show, not where he faces: his cast lays none of them. */
	public get SkillShotType(): ESkillShotType
	/** A ball turns over once each `seconds_per_rotation` as it goes. */
	public get RollPeriod(): number
	/** A rolling ball strikes within `roll_radius`. */
	public get ProjectileRadius(): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
