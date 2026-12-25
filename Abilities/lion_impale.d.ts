// AUTO-GENERATED - do not edit.
declare class lion_impale extends Ability implements INuke {
	/**
	 * Seconds a unit it strikes is tossed up for, its damage dealt as the unit comes down: the
	 * game's own number, not in the ability's data.
	 */
	public static readonly TossTime = 0.5
	public get ProjectileForwardOnly(): boolean
	public get AppliesUnitState(): bigint
	/** It stuns as it strikes and hurts as the unit comes down from the toss (`TossTime`). */
	public get BlowLag(): number
	/** Not a unit it has tossed up already: what that one is still to take is `modifier_lion_impale`'s. */
	public ReachesAt(target: Unit, time: number, pastBlock?: boolean): boolean
	public get SkillshotRange(): number
	/**
	 * Whether Earth Spike goes out as a 30-degree cone rather than a line: `cone_shaped` non-zero,
	 * which a talent gives. `EndRadius` widens with it.
	 */
	public get IsConeShaped(): boolean
	/** Radians between the center spike and either outer spike when the cone talent is active. */
	public get SpikeSpread(): number
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	/** The spikes fly `length_buffer` past the cast range. */
	public get Range(): number
	/**
	 * With the talent three spikes fan out from Lion, the outer two 15 degrees off the cast - a
	 * cone of 30 degrees, each spike `width` wide: the cast covers the cone as wide as a spike at
	 * him and wider the farther they go.
	 */
	public get EndRadius(): number
	/** Each spike of the cone is a line of its own, no wider at its end. */
	public get ProjectileEndRadius(): number
	/** The spikes strike where they are: no front runs ahead of them. */
	public get FrontLead(): number
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
