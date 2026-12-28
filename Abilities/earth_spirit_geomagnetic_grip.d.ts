// AUTO-GENERATED - do not edit.
/**
 * Geomagnetic Grip pulls a remnant or an ally to Earth Spirit: the remnant comes from where it
 * stands straight to where he stood as the cast went, `pull_units_per_second` fast, silencing and
 * harming every enemy within `AOERadius` of its way for `duration` (`PullHitTime`). A remnant
 * cannot be clicked: the grip goes at the ground under it.
 */
declare class earth_spirit_geomagnetic_grip extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/**
	 * The remnant it pulls rides through his enemies, or a unit Enchant Remnant turned into one; an
	 * ally pulled harms nobody.
	 */
	public ChargesOn(modifier: Modifier): boolean
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
	/** Cast at an ally it pulls him to Earth Spirit (`MotionOn`); an enemy it only silences. */
	public get MovesTarget(): boolean
	/** It pulls its target toward its caster. */
	public get PullsTarget(): boolean
	/**
	 * How far an ally may stand from Earth Spirit for a cast at him, short of a remnant's:
	 * `cast_range_heroes` and the cast range Earth Spirit's items add.
	 */
	public get AllyCastRange(): number
	/**
	 * The pull a cast from `from` at an ally at `toward` gives him at `landsAt`: straight at Earth
	 * Spirit, `pull_units_per_second_heroes` fast, till he is within the ability's radius of him.
	 * None for an ally farther than `AllyCastRange`, for one that near already, and for an enemy.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** Where the pull ends, short of where Earth Spirit stood as the grip went. */
	public ChargeGoalOf(modifier: Modifier): Nullable<Vector3>
	/**
	 * An enemy's grip reaches a unit only by a remnant it may pull through it (`RemnantCatching`), or
	 * by the one it pulls already.
	 */
	public TargetsAt(target: Unit, time: number): boolean
	/** Whether it pulls a remnant now. */
	public get Pulls(): boolean
	/**
	 * The remnant within cast range whose pull, cast now, reaches `target` soonest (`PullHitTime`),
	 * or none. A flying one, kicked or pulled already, is passed by: its pull would start
	 * elsewhere.
	 * @example
	 * const remnant = grip.RemnantCatching(enemy)
	 * if (remnant !== undefined) {
	 * 	grip.UseAbility(remnant.Position)
	 * }
	 */
	public RemnantCatching(target: Unit): Nullable<EarthSpiritStone>
	/**
	 * Seconds from now until the remnant at `remnant`, pulled by a cast now, passes `target` where
	 * the target will be then - within `AOERadius` and its hull of the pull's way; `Infinity` when
	 * the pull misses it.
	 */
	public PullHitTime(remnant: Unit, target: Unit): number
}
