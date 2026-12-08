// AUTO-GENERATED - do not edit.
declare class jakiro_dual_breath extends Ability {
	public get ProjectileForwardOnly(): boolean
	/** The launch position, end position, speed and radii of one ice or fire breath. */
	public ReadBreathFlight(particle: NetworkedParticle): Nullable<{
		Origin: Vector3
		End: Vector3
		Speed: number
		StartRadius: number
		EndRadius: number
	}>
	public get EndRadius(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * The fire's burn: `burn_damage` a second over each half second for `AbilityDuration` after it
	 * reaches a unit. Its ticks are the server's own, not in the data: the first 0.1 s after the
	 * burn is laid, then one every 0.5 s; laid anew, it keeps them.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
