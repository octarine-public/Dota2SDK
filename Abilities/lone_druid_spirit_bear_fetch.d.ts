// AUTO-GENERATED - do not edit.
declare class lone_druid_spirit_bear_fetch extends Ability {
	public GetBaseDamageForLevel(level: number): number
	/** None as the bear takes hold: `damage` comes while it drags the unit (`DamageOverTime`). */
	public GetRawDamage(_target: Unit): number
	/**
	 * `damage` in equal shares each `tick_rate` of `duration` while the bear drags the unit, the
	 * first as it takes hold, none as it lets go.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
