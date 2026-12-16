// AUTO-GENERATED - do not edit.
/**
 * The Naga Siren's Ensnare: a net thrown at the point roots the units within `radius` of it as it
 * lands, flying at `net_speed` and no sooner than `min_impact_delay`. It reaches
 * `PredictionSDK.Threats` as that circle, guessed from her facing in her cast point, then round the
 * spot the net flies at.
 */
declare class dark_carnival_naga_siren_ensnare extends Ability {
	/** The net roots the units it lands on for `root_duration`. */
	public get AppliesUnitState(): bigint
	public get SkillShotType(): ESkillShotType
	/**
	 * The net flies at a unit the game puts at the point, and lands on the units within `radius`
	 * of it.
	 */
	public get SplashRadius(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** `attack_damage_pct` percent of its attack damage. */
	public GetRawDamage(): number
}
