// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's Bounce Attack: he throws balls that land within `impact_radius` of a marker the game
 * shows until the ball lands, at a moment it does not tell, and each bounce lands in a marker laid
 * as the one before lands. With `new_behavior` 0 a ball then rolls on at `roll_speed`, striking
 * the enemies within `roll_radius` as it rolls over them; otherwise it bounces out of the arena.
 * Each marker reaches `PredictionSDK.Threats` as that circle, standing until the ball lands in it,
 * and each rolling ball as its roll along the way it faces.
 */
declare class dark_carnival_cogliacci_bounce_attack extends Ability {
	/** The balls land where their markers show, not where he faces: his cast lays none of them. */
	public get SkillShotType(): ESkillShotType
	/** A ball turns over once each `seconds_per_rotation` as it goes. */
	public get RollPeriod(): number
	/** A rolling ball strikes within `roll_radius`. */
	public get ProjectileRadius(): number
	/** `roll_speed`; 0 under the new behaviour, where the balls do not roll. */
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
