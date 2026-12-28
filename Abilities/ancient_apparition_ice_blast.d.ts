// AUTO-GENERATED - do not edit.
/**
 * Ice Blast: a tracer flies `speed` fast from Ancient Apparition toward the point cast at, anywhere
 * on the map; released (`ancient_apparition_ice_blast_release`), it blows up where it is, at least
 * `radius_min` wide - the wider the longer it flew. Our own cast is placed as that blast; in flight,
 * `TracerReaches` says when to release it. The tracer itself harms nothing: a blast is told once
 * it is released, by the particle of the ball flying out to it, which lays the frostbite on those
 * it passes over (`Ball`).
 */
declare class ancient_apparition_ice_blast extends Ability {
	/** Its frostbite lands on a unit in a cyclone too; its ticks hurt it only once it is out. */
	public get HitsInvulnerable(): boolean
	/** A cyclone keeps the blow of its blast off, leaving the game the frostbite too. */
	public get KeptOffBy(): bigint
	/** With the Shard the blast freezes the units it hits as Cold Feet does. */
	public get AppliesUnitState(): bigint
	/** The freeze is Cold Feet's own: none on a unit immune to debuffs, though the blast hits it. */
	public StatesOnAt(target: Unit, time: number): bigint
	/** Nothing heals a frostbitten unit, for `frostbite_duration`. */
	public StopsHealingFor(target: Unit): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The blast its release sends out, not the tracer. */
	public get StrikesEnemies(): boolean
	/** The tracer lands nothing where it was sent. */
	public CarriesLanding(_speed: number): boolean
	/** The tracer hits nothing on its way. */
	public get ProjectileRadius(): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * The frostbite the blast lays: `damage_per_second` each second from a second after a unit is
	 * first touched, the last as it ends, `frostbite_duration` after the blast; the blast renews
	 * the time, not the ticks'; the second is not in the data. A unit frostbitten below `kill_pct`
	 * of its health shatters (`modifier_ice_blast.KillThreshold`). The target's status resistance
	 * shortens it.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public get CastRange(): number
	public get SkillShotType(): ESkillShotType
	/** The tracer of this cast in flight, or none. */
	public get Tracer(): Nullable<LinearProjectile>
	/**
	 * Seconds until the tracer in flight is over the spot of its way nearest `position` - below 0
	 * once past it; `Infinity` with none in flight.
	 * @example
	 * if (iceBlast.TracerReaches(enemy.Position) <= GameState.TickInterval) {
	 * 	release.UseAbility()
	 * }
	 */
	public TracerReaches(position: Vector3): number
}
