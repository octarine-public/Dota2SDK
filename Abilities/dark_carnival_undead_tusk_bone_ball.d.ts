// AUTO-GENERATED - do not edit.
/**
 * The Undead Tusk's Bone Ball: he winds up for `windup`, then rolls at the unit he casts it at at
 * `speed`, striking the units within `radius` of him. It reaches `PredictionSDK.Threats` on the
 * unit he faces until the windup ends.
 */
declare class dark_carnival_undead_tusk_bone_ball extends Ability {
	/** The ball stuns the units it strikes for `stun_duration`. */
	public get AppliesUnitState(): bigint
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** `damage_pct` percent of its attack damage. */
	public GetRawDamage(): number
}
