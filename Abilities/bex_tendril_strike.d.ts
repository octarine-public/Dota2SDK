// AUTO-GENERATED - do not edit.
/**
 * Tendril Slam: Bex's tentacle (`bex_tendril`) comes down along the line it faces, as long as its
 * `attack_range` and `strike_radius` to either side, dealing the `damage` of that ability to each
 * enemy on it.
 */
declare class bex_tendril_strike extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** Every blow of Tendril from Beyond is one of these. */
	public get StrikesFor(): string
	/** The whole line is struck at once, from the tentacle on. */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseDamageForLevel(_level: number): number
}
