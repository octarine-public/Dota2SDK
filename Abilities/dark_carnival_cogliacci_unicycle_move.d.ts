// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's Unicycle Move: he rides to the point, striking the enemies within `hit_radius` as
 * he passes them, on some rides throwing daggers to his sides every `scuttle_dagger_interval`;
 * or he leaps there, leaving a whoopee cloud where he took off. Every cast makes the next ride
 * faster and harder (`Escalation`). The ride reaches `PredictionSDK.Threats` along his facing
 * while he winds it up and as he rides, each dagger as a line and the cloud as the circle its
 * particle shows until it clears, each hurting as its own part (`AbilityPart`).
 */
declare class dark_carnival_cogliacci_unicycle_move extends Ability {
	/**
	 * The rides Cogliacci has made, each adding `escalation_speed_pct_per_cast` percent to the
	 * ride's speed and `escalation_damage_pct_per_cast` percent to its damage (`DamageScale`).
	 */
	public get Escalation(): number
	/**
	 * How many times harder than on his first ride each of his hits lands now - the ride, a
	 * dagger and its bleed, the cloud: `escalation_damage_pct_per_cast` percent more for each
	 * ride made (`Escalation`).
	 */
	public DamageScale(level?: number): number
	/** A dagger hits with `scuttle_dagger_width` all along its flight. */
	public get ProjectileRadius(): number
	public get ProjectileEndRadius(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
