// AUTO-GENERATED - do not edit.
declare class bristleback_hairball extends Ability {
	public get DamageType(): DAMAGE_TYPES
	public GetRawDamage(target: Unit): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * The hairball flies the whole way to the point it was cast at and bursts there, Quill Spray
	 * and Nasal Goo around it: a circle, not a line.
	 */
	public get SkillShotType(): ESkillShotType
	public GetBaseDamageForLevel(level: number): number
}
