// AUTO-GENERATED - do not edit.
/**
 * Flamethrower: a flame `length` long and `width` wide before Timbersaw, turning and going with
 * him while it lasts.
 */
declare class shredder_flamethrower extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	/** The flame lies along the way Timbersaw faces, not round him. */
	public get SkillShotType(): ESkillShotType
	/** The flame goes the way Timbersaw faces: he turns to his target before it is cast. */
	public get UsesRotation(): boolean
	/** The flame goes where Timbersaw goes while it lasts. */
	public get AreaMovesWithCaster(): boolean
	/**
	 * The flame burns the units before Timbersaw while it lasts (`duration`) and
	 * `debuff_linger_duration` after: `damage_per_second` a second over each half second, the first
	 * as it starts or touches the unit, none as the linger ends. The half second is the server's own, not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
