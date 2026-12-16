// AUTO-GENERATED - do not edit.
/**
 * The submerged frog's Emerge: as its cast point ends it leaps out of the water to the point
 * (`modifier_frog_emerge`), landing on the units within `radius` of it with `damage_pct` percent
 * of its attack and stunning them. It reaches `PredictionSDK.Threats` as that circle from its cast
 * point on and through the leap.
 */
declare class frog_emerge extends Ability {
	/** The leap stuns the units it lands on for `stun_duration`. */
	public get AppliesUnitState(): bigint
	/** It lands as a circle on the point it is cast at, wherever the frog faces. */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	/** The leap over level ground (`LeapTime`). */
	public GetBaseActivationDelayForLevel(level: number): number
	/**
	 * Seconds the leap from `from` to `to` takes: under `acceleration_z` the frog rises to the
	 * higher of `min_height_above_highest` over the higher ground and `min_height_above_lowest`
	 * times `duration` squared over the lower, then falls to `to`.
	 */
	public LeapTime(from: Vector3, to: Vector3, level?: number): number
	/** `damage_pct` percent of the frog's attack damage. */
	public GetRawDamage(): number
}
