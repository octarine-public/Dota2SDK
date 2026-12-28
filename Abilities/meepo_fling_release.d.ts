// AUTO-GENERATED - do not edit.
/**
 * Fling, of Aghanim's Shard: throws the unit Divided We Stand carries at an enemy, a Meepo or a
 * point up to `range` away, flying at `fling_movespeed`; on impact it deals `fling_damage` and
 * slows the enemies within `impact_radius` by `movement_slow` percent for `fling_slow_duration`
 * (`modifier_meepo_fling_slow`). Shown only while Meepo carries a unit.
 */
declare class meepo_fling_release extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** The throw's reach, `range`: the data gives the ability no cast range. */
	public GetBaseCastRangeForLevel(level: number): number
	/**
	 * An enemy, or of its side only another Meepo of the same player that is neither carried nor
	 * flying (`modifier_meepo_fling_held`, `modifier_meepo_flung`); the game turns others down.
	 */
	public CanTarget(unit: Unit): boolean
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
