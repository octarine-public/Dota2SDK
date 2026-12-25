// AUTO-GENERATED - do not edit.
declare class disruptor_thunder_strike extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/** Each strike hits the caster's enemies within `radius` of the unit it is on, the first too. */
	public get SplashRadius(): number
	/**
	 * Its `strikes`, every `strike_interval`, the first as it lands, the last as the modifier ends:
	 * `strike_damage` for the first and `strike_damage_bonus` more for each one after it.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
