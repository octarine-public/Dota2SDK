// AUTO-GENERATED - do not edit.
/**
 * Gorgon's Grasp: `volley_count` volleys along the way it is cast, one after another at
 * `volley_interval`, each `radius_grow` wider than the last and `volley_spread_pct` percent of the
 * last one's radius farther. The second lands at the point cast at, the first before it, and a
 * unit is struck once a cast.
 */
declare class medusa_gorgon_grasp extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/**
	 * The root after the blow: `damage_pers` a second over each `damage_interval` of `duration`,
	 * the first as it roots, none as it ends.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** Of the volley at the point cast at: the second, or the only one. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** Of the volley at the point cast at. */
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * Not a unit an earlier volley of the cast landing at `time` takes: one the root of that volley
	 * is on, or one that will stand in it as it lands.
	 */
	public TargetsAt(target: Unit, time: number): boolean
	public get AppliesUnitState(): bigint
	/**
	 * A circle, not a line: the grasp lands around the point after the delay, its volleys widening
	 * there. It is an area cast at a point (AOE | POINT, `radius`); nothing travels.
	 */
	public get SkillShotType(): ESkillShotType
}
