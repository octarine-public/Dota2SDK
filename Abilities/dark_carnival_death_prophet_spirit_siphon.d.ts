// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival Death Prophet's Spirit Siphon: a link to the unit it is cast at that drains it
 * every `tick_interval` for `haunt_duration`, by `attack_damage_pct_per_second` percent of her
 * attack a second, and breaks as the unit's middle gets farther than its cast range and
 * `siphon_buffer` from hers. No modifier on the unit shows the link; it reaches
 * `PredictionSDK.Threats` as the tether its particle binds to the unit.
 */
declare class dark_carnival_death_prophet_spirit_siphon extends Ability {
	/** The link breaks past its cast range and `siphon_buffer`, from her middle to the unit's. */
	public TetherRangeOf(): number
	/** A drain every `tick_interval` while the link holds, the first that long after it takes hold. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
