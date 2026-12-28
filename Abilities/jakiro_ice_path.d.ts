// AUTO-GENERATED - do not edit.
declare class jakiro_ice_path extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(_level: number): number
	/** The ice comes up along its whole path at once: a line without a projectile. */
	public get SkillShotType(): ESkillShotType
	/** The path stuns whoever comes onto it once, as long as it stands. */
	public StandsFor(_states: bigint): number
	public get AppliesUnitState(): bigint
	public GetBaseActivationDelayForLevel(level: number): number
}
