// AUTO-GENERATED - do not edit.
declare class phoenix_launch_fire_spirit extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * The burn a spirit lays on the units within `radius` where it lands: `damage_per_second` a
	 * second over each `tick_interval` for `duration`, the first a tick after it, none as it ends.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * A circle, not a line: the spirit flies to the point it was launched at and burns around it
	 * there.
	 */
	public get SkillShotType(): ESkillShotType
	/** The Fire Spirits', whose burn it lays: the launch's data marks nothing. */
	public DispellableOf(data: AbilityData): SPELL_DISPELLABLE_TYPES
}
