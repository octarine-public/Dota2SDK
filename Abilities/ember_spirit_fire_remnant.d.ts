// AUTO-GENERATED - do not edit.
declare class ember_spirit_fire_remnant extends Ability {
	/**
	 * Cast the way Ember Spirit stands while he bears `modifier_ember_spirit_fire_remnant`
	 * (`Ability.RequiresFacing`).
	 */
	public get RequiresFacing(): boolean
	public get Speed(): number
	/**
	 * A circle, not a line: the remnant runs to the point it was cast at and lies there, its blast
	 * around it once Ember Spirit dashes in. Read as a line, its run would end a radius and the
	 * target's hull short of the point, and the remnant would be expected there too early.
	 */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The remnant harms none on its run: it blasts as Ember Spirit dashes to it. */
	public get ProjectileRadius(): number
	/** Nor as it comes to its spot. */
	public CarriesLanding(_speed: number): boolean
	public GetBaseCastRangeForLevel(level: number): number
	/** Radius around a remnant the shard's interaction reaches; zero without the shard. */
	public get ShardChargeRadius(): number
}
