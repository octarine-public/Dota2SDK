// AUTO-GENERATED - do not edit.
/**
 * Martyrdom: Chen's Zealot gives its life to hit an enemy for `base_value` and `current_hp_pct` of
 * the health it has left (or to heal an ally for a share of that).
 */
declare class chen_martyrdom extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** The Zealot dies casting it and comes back about 30 s later: what it is for is the kill. */
	public get IsFinisher(): boolean
	/**
	 * Magical: the data names no type, and the target's magic resistance cuts the damage the game
	 * deals.
	 */
	public get DamageType(): DAMAGE_TYPES
	public GetRawDamage(target: Unit): number
	/** The damage flies to its target as a projectile. */
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
