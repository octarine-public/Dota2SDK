// AUTO-GENERATED - do not edit.
declare class shadow_shaman_urnaconda extends Ability {
	/** Magical: its data names no type. */
	public DamageTypeOf(): DAMAGE_TYPES
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * A circle, not a line: the ward flies to the point it was cast at and lands there, harming
	 * around it.
	 */
	public get SkillShotType(): ESkillShotType
	public GetBaseDamageForLevel(level: number): number
	/** The ward harms the enemies where it comes down (`impact_damage`); the data types no damage. */
	public get StrikesEnemies(): boolean
}
