// AUTO-GENERATED - do not edit.
/**
 * The Howling Mass: after a cast point of a second and `transform_duration` more, Bex rolls as a
 * mass of tentacles for `duration`, burning the enemies within `damage_radius` every
 * `damage_tick_rate`; Engorge comes in its place on the bar for that time. Bex holds
 * `modifier_bex_howling_mass` for `transform_duration` and `duration` together.
 */
declare class bex_howling_mass extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/** The transformation before the mass rolls: `transform_duration`. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** Seconds between two burns of the mass: the first server tick more than `damage_tick_rate` on. */
	public get BurnEvery(): number
	/** The madness each burn builds on an enemy (`bex_madness`): `madness_per_second` over `damage_tick_rate`. */
	public get MadnessPerBurn(): number
	public get AreaMovesWithCaster(): boolean
	/** Whether Bex rolls as the mass now. */
	public get IsRolling(): boolean
	/**
	 * The mass burns the enemies within `damage_radius` of Bex while he rolls:
	 * `damage_per_second` over each `damage_tick_rate`, on Bex's own clock whoever walks in - the
	 * first on the server tick after the transformation ends, each next on the first one more than
	 * `damage_tick_rate` after the last (`DamageTicks.PastBy`); none after a unit walks out. What
	 * lengthens the roll renews the buff and leaves the burns' times as they were.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The mass takes `shield_base` damage of any type for Bex before his health does. */
	public BarrierOn(_target: Unit): number
	/** Its barrier stands as long as the mass does. */
	public GuardDuration(_target: Unit): number
}
