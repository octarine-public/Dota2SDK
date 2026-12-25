// AUTO-GENERATED - do not edit.
/**
 * The frog shaman's Swing: as his cast point ends he sweeps his weapon from the point to his hand,
 * striking every enemy within `damage_radius` of that line with his attack and knocking it back.
 * It reaches `PredictionSDK.Threats` as that line out to his cast range while he winds it up.
 */
declare class dark_carnival_frog_shaman_swing extends Ability {
	/** The units it strikes are knocked back, stunned while they fly. */
	public get AppliesUnitState(): bigint
	/** It knocks the units it strikes back `knockback_distance`. */
	public get MovesTarget(): boolean
	/** The knockback lasts `knockback_duration`. */
	public MovesTargetFor(): number
	/** The swing lands along the whole line at once, though its data casts it at a point. */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * Each unit swept takes the shaman's attack, at the roll `context` asks for, the lowest with none
	 * named.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
}
