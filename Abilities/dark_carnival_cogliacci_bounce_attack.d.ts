// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's Bounce Attack: balls land within `impact_radius` of markers the game shows and leave
 * fire. A bounce's marker is laid as on level ground: the ball lands past it and later on lower
 * ground, short of it and sooner on higher. With `new_behavior` 0 a ball then rolls on at
 * `roll_speed` within `roll_radius`. `PredictionSDK.Threats` holds the circle each ball comes down
 * on, from its landing until its marker goes, each roll, and each fire until it goes out.
 */
declare class dark_carnival_cogliacci_bounce_attack extends Ability {
	/** A ball stuns the units it lands on for `impact_stun_duration`; its fire stuns no one. */
	public get AppliesUnitState(): bigint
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
