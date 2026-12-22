// AUTO-GENERATED - do not edit.
/**
 * Aghanim's Summon Portals: he brings his staff down `staff_crush_delay` past the cast point,
 * crushing the units within `staff_crush_radius` of him, and channels portals that send spears. The
 * crush reaches `PredictionSDK.Threats` as that circle round him, each spear as a line of its own.
 */
declare class dark_carnival_aghanim_summon_portals extends Ability {
	/** The crush stuns the units it lands on for `staff_crush_stun_duration`. */
	public get AppliesUnitState(): bigint
	/** The crush falls round him wherever he casts it. */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** Its channel only opens the portals. */
	public get ChannelLands(): boolean
}
