// AUTO-GENERATED - do not edit.
declare class crystal_maiden_crystal_clone extends Ability {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/**
	 * The statue left where Crystal Maiden stood frostbites every enemy within `frostbite_radius`
	 * as it breaks (`ActivationDelay`): Frostbite's root and disarm, for Frostbite's time.
	 */
	public get AppliesUnitState(): bigint
	/** Frostbite's, all the damage it deals: the data names no type. */
	public DamageTypeOf(data: AbilityData): DAMAGE_TYPES
	public get Range(): number
	/**
	 * When the statue breaks, at the latest: `anim_delay` and then `clone_duration`, or, while
	 * her Freezing Field is on, a round of its explosions over every sector. Her Crystal Nova or
	 * an explosion of the field falling near it breaks it at once.
	 */
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The clone shatters `clone_duration` after it stands, Frostbiting the units within
	 * `frostbite_radius` of it: Frostbite's own ticks from then
	 * (`crystal_maiden_frostbite.DamageOverTime`). Struck down or shattered by Crystal Maiden's own
	 * spells, it bites sooner: not in the forecast.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The ticks of the Frostbite the statue lays, counted from it into `out`. */
	public BiteOverTime(out: DamageTicks): boolean
	/** Struck down or shattered before its time, the statue bites at once. */
	public BurstsOnRemoval(): boolean
	/** She slides away from where she stands, the statue left there. */
	public get MovesCaster(): boolean
	/** She slides `hop_distance` whatever the point: the data gives the cast no range. */
	public get MoveLength(): number
	/** The slide and the dodge come with the cast: they wait for no statue to break. */
	public get StateDelay(): number
	/** The slide toward `toward`: `hop_distance` that way over `hop_duration`, however near it is. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
