// AUTO-GENERATED - do not edit.
/**
 * Will-O-Wisp: a wisp that lights up again and again where it was cast, hurting and holding the
 * enemies round it. It reaches `PredictionSDK.Threats` as that field while the wisp stands.
 */
declare class keeper_of_the_light_will_o_wisp extends Ability {
	/** Game time the last wisp came; `NaN` before the first. */
	public WispSince: number
	/** The hold comes only while the wisp is lit; between the flashes a unit in its radius is free. */
	public StatesOnAt(target: Unit, time: number): bigint
	/** Whether the last wisp is lit at the game time `time`, a tick either way of a flash counted. */
	public LitAt(time: number): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The wisp strikes the units within `radius` each time it lights up: `on_count` times,
	 * `wisp_damage` each, the first `off_duration_initial` after it lands, then each
	 * `on_duration` and `off_duration` on; none after a unit walks out.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** It first lights up `off_duration_initial` after it lands. */
	public get HitStateLag(): number
	/** The wisp holds whoever is near it at each flash. */
	public StandsFor(_states: bigint): number
	public get AppliesUnitState(): bigint
}
