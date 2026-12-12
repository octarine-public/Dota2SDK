// AUTO-GENERATED - do not edit.
/**
 * The flamethrower clown's Flamethrower: while he channels, flames `radius` wide fly at `speed`
 * from him toward the point. It reaches `PredictionSDK.Threats` as a line along his facing while he
 * casts and channels, and each flame as its own line once it flies.
 */
declare class dark_carnival_flamethrower extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** `attack_damage_pct` percent of its attack damage. */
	public GetRawDamage(): number
}
