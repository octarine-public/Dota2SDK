// AUTO-GENERATED - do not edit.
declare class storm_spirit_static_remnant extends Ability implements INuke {
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	public IsNuke(): this is INuke
	/** The remnant waits for whoever comes near it, as long as it stands. */
	public StandsFor(_states: bigint): number
	/**
	 * The remnant arms (`ActivationDelay`) while it flies, not before, and blows once armed as soon
	 * as the target's hull comes within `static_remnant_radius` of it, short of its middle: the hit
	 * is the later of the two, `TravelTime` only what the flight takes past the arming. One cast to
	 * stand (`AltCastState`) flies nowhere. A target it never catches keeps the time of the whole
	 * way.
	 */
	public GetCastTimeline(target: Unit | Vector3, options?: ICastTimelineOptions, out?: CastTimeline): CastTimeline
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
}
