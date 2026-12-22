// AUTO-GENERATED - do not edit.
/**
 * The Morphling boss's Ghostship: the ship sets out from him and sails `ghostship_distance` the way
 * he faces at `ghostship_speed`, then crashes on the units within `ghostship_width`. It reaches
 * `PredictionSDK.Threats` as that circle from the launch.
 */
declare class dark_carnival_morphling_automaton_kunkka_ghostship extends Ability {
	/** The crash stuns the units it lands on for `stun_duration`. */
	public get AppliesUnitState(): bigint
	/** The ship carries the crash to the end of its way. */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	/** The ship's sail: `ghostship_distance` at `ghostship_speed`. */
	public GetBaseActivationDelayForLevel(level: number): number
}
