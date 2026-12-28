// AUTO-GENERATED - do not edit.
declare class tiny_tree_channel extends Ability {
	/** Each tree strikes as an attack of Tiny's. */
	public get StrikesAsAttack(): boolean
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * A circle, not a line, by the game data (not checked in the game): each tree of the volley
	 * flies to the point the channel was cast at and splashes around it there.
	 */
	public get SkillShotType(): ESkillShotType
	/** Its trees go one each `interval` till the channel ends, the first that long after its start. */
	public get StrikesOnFor(): number
	/**
	 * Its trees fly all through the channel, each a threat of its own; the end of the channel brings
	 * nothing.
	 */
	public get ChannelLands(): boolean
	/**
	 * Tiny's attack at the roll `context` asks for, the lowest with none named, with Tree Throw's
	 * `bonus_damage`.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
}
