// AUTO-GENERATED - do not edit.
/**
 * Dive Bomb: a hawk of Summon Raptors leaps at an enemy beside Beastmaster and, a flight later
 * (`DiveTime`), deals it `dive_damage` and roots it for `dive_root_duration`, both of his
 * `beastmaster_summon_raptor`.
 */
declare class beastmaster_hawk_dive extends Ability implements INuke {
	/** Its root, no disable a cast of ours could count on (`AppliesUnitState`). */
	public get HitUnitState(): bigint
	public IsNuke(): this is INuke
	/** As far as a hawk circling Beastmaster at `roaming_radius` finds enemies: `attack_radius` of him. */
	public GetBaseCastRangeForLevel(_level: number): number
	/** The dive itself, from where the hawk flies now. */
	public GetBaseActivationDelayForLevel(_level: number): number
	public GetBaseDamageForLevel(_level: number): number
	public get ChargeContact(): number
	/** The enemy its cast was at, else the one the hawk faces most as it dives. */
	public ChargeTargetOf(_modifier: Modifier): Nullable<Unit>
	/** As fast as gets the hawk to its target when its dive ends. */
	public ChargeSpeedOf(hawk: Unit): number
	/**
	 * Seconds a dive lasts from `above` units over its target: up to `peak` over the higher of the
	 * two and down again, however far off the target is.
	 */
	public DiveTime(above: number): number
}
