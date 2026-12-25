// AUTO-GENERATED - do not edit.
declare class invoker_tornado extends invoker_spell_extends implements INuke {
	/**
	 * The lift: out of reach and out of action, both from the tick the tornado's modifier comes.
	 */
	public get AppliesUnitState(): bigint
	/** A cyclone: the game lifts for the whole of it whatever the target's status resistance. */
	public get IsAffectedByStatusResistance(): boolean
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** None as the tornado takes the unit up: its damage comes as the unit drops (`DamageOverTime`). */
	public GetRawDamage(_target: Unit): number
	/**
	 * The drop: `base_damage` and `wex_damage` by Wex as the lift ends, `lift_duration` by Quas
	 * after the tornado took the unit up. Nothing lands as it takes the unit up.
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/**
	 * A twister's burn while a unit stands in it: `twister_damage` a second by Wex over each
	 * `twister_tick_rate`, the first as it walks in, for `twister_duration` by Quas; half of it on
	 * a creep.
	 */
	public TwisterOverTime(out: DamageTicks, creep: boolean): boolean
}
