// AUTO-GENERATED - do not edit.
/**
 * Wall of Replica: a wall cast along a vector, centred on its first point, its length along the way
 * to the second. It slows an enemy touching it and makes a replica of an enemy hero the first time
 * it does. Cast at a point alone, with no vector, it lies along a way of its own. Aghanim's Scepter
 * leaves it as long (`Length`). While it stands it reaches `PredictionSDK.Threats` as that line.
 */
declare class dark_seer_wall_of_replica extends Ability implements IDebuff {
	/** How far either side of its line it touches a unit's hull. No data of the game says. */
	public static readonly Reach = 50
	public readonly DebuffModifierName = "modifier_dark_seer_wall_slow"
	public IsDebuff(): this is IDebuff
	/**
	 * The wall strikes a hero it touches once, magical though the data names no type.
	 */
	public get DamageType(): DAMAGE_TYPES
	public GetBaseDamageForLevel(level: number): number
	/**
	 * How long the wall is, end to end: `width`, with Aghanim's Scepter too, its
	 * `scepter_length_multiplier` playing no part.
	 */
	public get Length(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public get Range(): number
	/** The wall stands at once: a line without a projectile. */
	public get SkillShotType(): ESkillShotType
}
