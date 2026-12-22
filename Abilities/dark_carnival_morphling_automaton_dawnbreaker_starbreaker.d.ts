// AUTO-GENERATED - do not edit.
/**
 * The Morphling boss's Starbreaker: he spins `duration` walking `movement_distance` the way he
 * faces, swiping the units within `swipe_radius`, then smashes `smash_distance_from_hero` ahead of
 * him. It reaches `PredictionSDK.Threats` as the line from him to the smash: along his facing while
 * he winds it up, then the way he walks.
 */
declare class dark_carnival_morphling_automaton_dawnbreaker_starbreaker extends Ability {
	/** The smash stuns the units it lands on for `smash_stun_duration`. */
	public get AppliesUnitState(): bigint
	public GetBaseAOERadiusForLevel(level: number): number
	/** To the middle of the smash: his walk and the smash's distance from him. */
	public GetBaseRangeForLevel(level: number): number
	/** As fast as the way to the smash is through in the spin's `duration`. */
	public GetBaseSpeedForLevel(level: number): number
	/** One swipe's. */
	public GetBaseDamageForLevel(level: number): number
}
