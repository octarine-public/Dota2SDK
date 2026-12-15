// AUTO-GENERATED - do not edit.
declare class bloodseeker_rupture extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** `hp_pct` of the target's health as it lands (`HealthOf`). */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * While it lasts (`duration`), the rupture strikes a unit as it moves: `movement_damage_pct` of
	 * the way it went, walked or carried by a leap, each quarter of a second; the quarter is the
	 * server's own, not in the data. A unit may stand: only the way a motion carries it surely
	 * counts.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
