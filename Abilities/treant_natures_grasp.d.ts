// AUTO-GENERATED - do not edit.
declare class treant_natures_grasp extends Ability {
	/**
	 * The vines deal their damage only as they tick, on the units in them: `damage_per_second` a
	 * second over each quarter second for `vines_duration` and half a second after, as their aura
	 * lingers, the first a tick after they latch, the last as that ends; none after a unit walks
	 * out. The quarter and half seconds are the server's own, not in the data. None at a unit the vines
	 * hold already: the debuff on it counts the ticks.
	 */
	public DamageOverTime(out: DamageTicks, level: number, target?: Unit): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * How fast the vines grow out: one every `vine_spawn_interval` along the line, every
	 * `creation_interval` (175 per 0.1 s, 1750 a second). Cast nearer, they still grow to the end
	 * of his range: the point sets only the line's direction.
	 */
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
}
