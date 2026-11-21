// AUTO-GENERATED - do not edit.
/**
 * Searing Swoop, the Ancient Black Dragon's: it flies a loop `dive_length` long and `dive_width`
 * wide toward the cast point and back over `dive_duration`, leaving fire of `radius` behind it that
 * burns for `duration`.
 */
declare class black_dragon_fireball extends Ability {
	/** `player_cast_point` while a player controls the dragon, its data's otherwise. */
	public GetBaseCastPointForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The fire burns the units in it while it lasts (`duration`): `damage` a second over each
	 * `burn_interval`, the first as its burn is laid on a unit.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
