// AUTO-GENERATED - do not edit.
/**
 * The frog mystic's Bubble Lob: a bubble lobbed at the point, landing on the units within `radius`
 * of it `air_time` after the throw. It reaches `PredictionSDK.Threats` as that circle from the
 * throw, round the spot the game marks for it.
 */
declare class dark_carnival_frog_mystic_bubble_lob extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/** The bubble lands `air_time` after the throw; its spot marker carries no duration. */
	public GetBaseActivationDelayForLevel(level: number): number
	/** `damage_pct` percent of its attack damage. */
	public GetRawDamage(): number
}
