// AUTO-GENERATED - do not edit.
declare class invoker_sun_strike extends invoker_spell_extends implements INuke {
	/** The strike's damage by Exort's level, as the game's `levelkey`. */
	public get AbilityDamage(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/**
	 * Its damage at `target` struck: `damage` by Exort's level spread evenly over the enemy units
	 * it hits (Liquipedia) - those standing in its area around `target` now, their hulls in it,
	 * `target` among them; a building and an invulnerable unit take none and count for none. A
	 * ward counts here, which the game leaves out: the forecast reads low then, never high.
	 */
	public GetRawDamage(target: Unit): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public get CastRange(): number
	/**
	 * How many strikes Cataclysm calls beside each enemy hero in sight; none without it. Cataclysm
	 * is Sun Strike cast on Invoker himself, granted by the Exort variant of Aghanim's Scepter.
	 */
	public get CataclysmCount(): number
	/** How near each hero a strike of Cataclysm may fall; it falls at random between this and `CataclysmMaxRange`. */
	public get CataclysmMinRange(): number
	/** How far from each hero a strike of Cataclysm may fall. */
	public get CataclysmMaxRange(): number
	/**
	 * The chance a Cataclysm landing `delay` seconds from now takes `target` with at least one of
	 * the `CataclysmCount` strikes beside it. Each falls at random between `CataclysmMinRange` and
	 * `CataclysmMaxRange` from where the hero stands `ActivationDelay` before they land and takes
	 * what its radius covers, hull counted; the hero meanwhile gets as far as it can, any way
	 * (`Unit.ReachBetween`). The strikes count as falling on their own: the game keeps them apart,
	 * mostly on opposite sides, so the real chance is never lower. Zero without Cataclysm.
	 * @example
	 * const timeline = sunStrike.GetCastTimeline(invoker)
	 * if (sunStrike.CataclysmHitProbability(enemy, timeline.HitTime) >= 0.7) {
	 * 	invoker.CastTarget(sunStrike, invoker)
	 * }
	 */
	public CataclysmHitProbability(target: Unit, delay: number): number
	/** `CataclysmHitProbability` in the buckets every cast's prediction uses. */
	public CataclysmHitChance(target: Unit, delay: number): EHitChance
}
