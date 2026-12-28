// AUTO-GENERATED - do not edit.
/**
 * Laser: `laser_damage` and a blind as it is cast; the Scepter's Shrink Ray takes a share of health
 * with it. The beam that flies at the target after is only seen.
 */
declare class tinker_laser extends Ability implements INuke {
	public get ProjectileAttachment(): string
	/** The beam strikes as the cast goes off; what flies to the unit after it deals nothing. */
	public get ThrowsForShow(): boolean
	public IsNuke(): this is INuke
	/**
	 * What it takes off `target`: `laser_damage`, and with the Scepter `scepter_reduction_pct` percent of
	 * the health it has as the beam hits, which nothing reduces.
	 */
	public GetDamage(target: Unit, context?: IDamageContext): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** Its blind has every attack miss: the data's `miss_rate` is all of them. */
	public get BlindsTarget(): boolean
}
