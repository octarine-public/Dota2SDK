// AUTO-GENERATED - do not edit.
/**
 * The Gaoler's Shock: through his channel a field round him shocks the units inside it every
 * `shock_interval`, the first as the channel starts, `start_radius` wide and `radius_step` wider at
 * each shock after. It reaches `PredictionSDK.Threats` as those shocks
 * (`PulseShapeTimeline`), from his cast point to the end of the channel; a unit the field reaches
 * takes every shock after it while it stays inside (`DamageOverTime`).
 */
declare class dark_carnival_gaoler_shock extends Ability {
	/** Its shocks come all through the channel, not once as it ends. */
	public get ChannelStreams(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** `attack_damage_pct` percent of its attack damage. */
	public GetRawDamage(): number
	/**
	 * The shocks after the one that lands as the blow, `shock_interval` apart to the end of the
	 * channel: of a channel going on, those after the next. Each strikes a unit that stays in the
	 * field, which only grows.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The shocks timed from the start of the channel: the one going on, or the one the cast leads into. */
	public GetShapeTimeline(input: PredictionInput, _output: PredictionOutput): IShapeTimeline
}
