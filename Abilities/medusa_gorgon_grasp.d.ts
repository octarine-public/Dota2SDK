// AUTO-GENERATED - do not edit.
declare class medusa_gorgon_grasp extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/**
	 * The root after the blow: `damage_pers` a second over each `damage_interval` of `duration`,
	 * the first as it roots, none as it ends.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/**
	 * A circle, not a line: the grasp lands around the point after the delay, its volleys widening
	 * there. It is an area cast at a point (AOE | POINT, `radius`); nothing travels.
	 */
	public get SkillShotType(): ESkillShotType
}
