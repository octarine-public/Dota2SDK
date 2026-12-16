// AUTO-GENERATED - do not edit.
/**
 * The Primal Beast boss's Pulverize: he holds the unit he casts it at for `channel_time`, slamming
 * it down every `interval`, each slam striking the units within `splash_radius` of it. It reaches
 * `PredictionSDK.Threats` as that circle round the unit he faces.
 */
declare class dark_carnival_primal_beast_pulverize extends Ability {
	/** Each slam stuns the units it strikes for `ministun`. */
	public get AppliesUnitState(): bigint
	public GetBaseChannelTimeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The slams deal its damage while the boss channels: one each `interval`, the first an
	 * `interval` in, as many as fit in `channel_time`, each `damage_pct` percent of his attack
	 * damage and `bonus_damage_per_hit_pct` percent more for each slam before it.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
