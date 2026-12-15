// AUTO-GENERATED - do not edit.
/**
 * The Morphling boss's Adaptive Strike while he is agile: as his channel ends the game marks a
 * circle of `radius` where it strikes, and as the marker's delay runs out the strike deals its
 * damage to the units within and stuns them for `stun_duration`. It reaches
 * `PredictionSDK.Threats` as the circle the marker shows, landing as the delay runs out.
 */
declare class dark_carnival_morphling_automaton_agi_adaptive_strike extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
