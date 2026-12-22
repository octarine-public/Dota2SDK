// AUTO-GENERATED - do not edit.
/**
 * The Life Stealer boss's Infest: he climbs into the hero he casts it at and bursts out
 * `infest_duration` later, dealing `explosion_damage` to that hero and its allies within
 * `explosion_radius`. It reaches `PredictionSDK.Threats` as that circle round the host, wherever it
 * goes, from the moment he is in.
 */
declare class dark_carnival_life_stealer_automaton_infest extends Ability {
	/** The burst stuns the units it lands on for `exit_stun_duration`. */
	public get AppliesUnitState(): bigint
	public GetBaseAOERadiusForLevel(level: number): number
	/** The burst lands on the heroes round its host as well. */
	public get SplashRadius(): number
	public GetBaseDamageForLevel(level: number): number
	/** He bursts out `infest_duration` after he is in. */
	public GetBaseActivationDelayForLevel(level: number): number
}
