// AUTO-GENERATED - do not edit.
/**
 * The swarm beetle's Explosion: primed, it blows up `explosion_delay` later on the units within
 * `radius` of where it was primed, with `attack_damage_pct` percent of its attack. It reaches
 * `PredictionSDK.Threats` as that circle, from the ring its priming shows.
 */
declare class dark_carnival_swarm_beetle_explosion extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public GetRawDamage(): number
}
