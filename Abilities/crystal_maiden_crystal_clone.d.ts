// AUTO-GENERATED - do not edit.
declare class crystal_maiden_crystal_clone extends Ability {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/**
	 * The statue left where Crystal Maiden stood frostbites every enemy within `frostbite_radius`
	 * as it breaks (`ActivationDelay`): Frostbite's root and disarm, for Frostbite's time.
	 */
	public get AppliesUnitState(): bigint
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
}
