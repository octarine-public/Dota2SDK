// AUTO-GENERATED - do not edit.
/**
 * The cosmic jelly's Acid Burst: a blow that would kill the jelly leaves it at 1 health and lights
 * a fuse, which the game marks round it. Between `min_delay_time` and `max_delay_time` later, as
 * the marker tells, it bursts on the units within `radius` with `explosion_damage_pct` percent of
 * its attack, slowing them, and leaves an acid pool there. The burst reaches
 * `PredictionSDK.Threats` as the circle its marker shows, landing as the fuse runs out, and the
 * pool as the circle it covers until it dries.
 */
declare class dark_carnival_cosmic_jelly_acid_burst extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/** `explosion_damage_pct` percent of the jelly's attack damage. */
	public GetRawDamage(): number
	/** The share of the jelly's attack damage its special value `name` names in percent. */
	public AttackShare(name: string, level?: number): number
}
