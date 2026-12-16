// AUTO-GENERATED - do not edit.
/**
 * The Life Stealer Automaton's Open Wounds: he leaps to the point for `leap_duration` and slows
 * the enemies within `radius` of where he lands. As his cast point begins the game marks the
 * circle he lands on; the leap reaches `PredictionSDK.Threats` as the circle the marker shows,
 * landing as the marker's delay runs out, and as the circle of his leap once he is in the air.
 */
declare class dark_carnival_life_stealer_automaton_open_wounds extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
