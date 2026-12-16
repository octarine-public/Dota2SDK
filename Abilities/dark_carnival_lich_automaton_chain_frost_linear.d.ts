// AUTO-GENERATED - do not edit.
/**
 * The Lich boss's Chain Frost: past its cast point he channels, and frost orbs fly `radius` wide
 * at `projectile_speed` as far as `distance`, each dealing `damage` and slowing the unit it
 * strikes. An orb that strikes a unit bounces off it `bounce_delay` later, at the nearest hero
 * within `spire_bounce_hero_radius`, or else at his nearest ice spire; off a spire, at the nearest
 * hero however far. The game's code sets the new orb out 25 past `radius` ahead of the struck
 * unit: the 100 recorded on 22 bounces at `radius` 75.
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
