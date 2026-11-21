// AUTO-GENERATED - do not edit.
declare class monkey_king_primal_spring extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(_level: number): number
	/**
	 * The channel: Monkey King leaves the tree once it runs out (`AbilityChannelTime`, 1.75 s),
	 * then flies to the point, so the impact comes the channel and the flight after the cast.
	 */
	public GetBaseActivationDelayForLevel(level: number): number
	/**
	 * A circle, not a line: Monkey King springs to the point he channelled at and lands there,
	 * striking around it. Read as a line, the spring would end a radius and the target's hull short
	 * of the point, and the impact would be expected too early.
	 */
	public get SkillShotType(): ESkillShotType
}
