// AUTO-GENERATED - do not edit.
/**
 * The giga clown's Jump Smash: as its swing, timed by `base_swing_speed`, ends, it strikes the
 * units within `impact_radius` of the spot its thinker marks for `attack_damage_pct` percent of
 * its attack and stuns them for `stun_duration`. The thinker is the one its Melee Smash marks
 * with too, named for whichever cast it; it reaches `PredictionSDK.Threats` as that circle until
 * the swing ends.
 */
declare class giga_clown_jump_smash extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/** `attack_damage_pct` percent of the clown's attack damage. */
	public GetRawDamage(): number
	public get AppliesUnitState(): bigint
}
