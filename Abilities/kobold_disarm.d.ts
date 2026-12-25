// AUTO-GENERATED - do not edit.
/**
 * A Kobold's line to its cast point's side as long as its cast range: `base_damage` to the enemies
 * within `radius` of it, their passives off for `break_duration`.
 */
declare class kobold_disarm extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** `speed`, quicker by as much as the cast range is longer than itself less `radius`. */
	public GetBaseSpeedForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
