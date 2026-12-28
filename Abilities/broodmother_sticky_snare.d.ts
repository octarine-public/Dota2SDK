// AUTO-GENERATED - do not edit.
/**
 * Sticky Snare, of Aghanim's Scepter: a strand `width` long cast along a vector, centred on the
 * vector's first point and lying along its way. It forms after `formation_delay` and roots the
 * enemies it catches for `root_duration`. As it forms and while it lies it reaches
 * `PredictionSDK.Threats` as that line.
 */
declare class broodmother_sticky_snare extends Ability {
	/** How far either side of its line it catches a unit's hull. No data of the game says. */
	public static readonly Reach = 50
	/**
	 * The strand waits for whoever touches it with no end of its own, not feeling one out of the game
	 * or immune to debuffs. One it cannot root for being invulnerable alone it lets go by from then on.
	 */
	public StandsFor(states: bigint): number
	public get AppliesUnitState(): bigint
	public GetBaseActivationDelayForLevel(level: number): number
	/** The strand catches what crosses it: half its length either side of where it is aimed. */
	public GetBaseAOERadiusForLevel(level: number): number
}
