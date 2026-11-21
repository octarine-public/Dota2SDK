// AUTO-GENERATED - do not edit.
/**
 * Sticky Snare, of Aghanim's Scepter: a strand `width` long cast along a vector, centred on the
 * vector's first point and lying along its way. It forms after `formation_delay` and roots the
 * enemies it catches for `root_duration`.
 */
declare class broodmother_sticky_snare extends Ability {
	public get AppliesUnitState(): bigint
	public GetBaseActivationDelayForLevel(level: number): number
	/** The strand catches what crosses it: half its length either side of where it is aimed. */
	public GetBaseAOERadiusForLevel(level: number): number
}
