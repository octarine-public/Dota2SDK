// AUTO-GENERATED - do not edit.
declare class lina_dragon_slave extends Ability implements INuke {
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	public get ThreatReach(): number
	public get EndRadius(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	/**
	 * Units per second the projectile's center travels. The server adjusts the base speed using
	 * cast range and the starting radius, then truncates it to a whole number.
	 */
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetRawDamage(target: Unit): number
	/** Slow Burn after the hit (`lina_slow_burn.BurnOf`). */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/** Each tick of Slow Burn deals its share of the hit (`lina_slow_burn.Share`). */
	public TickBonus(target: Unit): number
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
}
