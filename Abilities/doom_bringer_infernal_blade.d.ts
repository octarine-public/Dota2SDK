// AUTO-GENERATED - do not edit.
declare class doom_bringer_infernal_blade extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** Doom's attack at the roll `context` asks for, the lowest with none named. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
	public get AppliesUnitState(): bigint
	/**
	 * The burn the strike lays: `burn_damage` and `burn_damage_pct` percent of the unit's maximum
	 * health each second of `burn_duration`, the first a second after it lands, the last as it
	 * ends; the second is the server's own, not in the data, which gives the damage a second.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
