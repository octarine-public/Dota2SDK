// AUTO-GENERATED - do not edit.
declare class tiny_tree_channel extends Ability {
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * A circle, not a line, by the game data (not checked in the game): each tree of the volley
	 * flies to the point the channel was cast at and splashes around it there.
	 */
	public get SkillShotType(): ESkillShotType
	public GetRawDamage(target: Unit): number
	public GetDamage(target: Unit): number
}
