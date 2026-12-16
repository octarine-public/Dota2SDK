// AUTO-GENERATED - do not edit.
/**
 * The Lich boss's Chain Frost: past its cast point he channels, and frost orbs fly `radius` wide
 * at `projectile_speed` as far as `distance`, each dealing `damage` and slowing the unit it
 * strikes. Each orb reaches `PredictionSDK.Threats` as the line it flies; the cast point as a
 * line along the way he faces.
 */
declare class dark_carnival_lich_automaton_chain_frost_linear extends Ability {
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** Its channel only sends the orbs, each a threat of its own. */
	public get ChannelLands(): boolean
}
