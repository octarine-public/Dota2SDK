// AUTO-GENERATED - do not edit.
/**
 * Glimpse: a hero sent back where it stood some 4.4 seconds before (`SpotOf`) - set down there once its travel ends,
 * free to act on its way. A Linken's Sphere is asked as it is cast; as it lands only a unit out of
 * the game or immune, to spells or to debuffs, stays where it is (`KeptOffBy`).
 */
declare class disruptor_glimpse extends Ability {
	/** The longest the way back takes, in seconds, however far: the game's own cap, not in the data. */
	public static readonly LongestTravel = 1.8
	/**
	 * Once cast, its damage, its silence and the way back land on a unit that went into a cyclone
	 * meanwhile; a unit already invulnerable it is not cast at.
	 */
	public get HitsInvulnerable(): boolean
	public get KeptOffBy(): bigint
	/** The unit goes back where it stood `backtrack_time` before. */
	public get MovesTarget(): boolean
	public get SetsBack(): boolean
	/** That of a unit sent a long way back: a hero that walked on all the while. */
	public get ReturnTravel(): number
	/** Nor at a unit in one of the states that keep its landing off (`KeptOffBy`). */
	public TargetsAt(target: Unit, time: number): boolean
	/**
	 * The damage a Glimpse surely deals: `min_damage` - more by `damage_to_distance_pct` of the
	 * way the unit is sent back, up to `max_damage`, which its past positions would tell.
	 */
	public GetBaseDamageForLevel(level: number): number
	/**
	 * `damage_to_distance_pct` percent of the way a unit on its way back is sent, within `min_damage`
	 * and `max_damage`; `min_damage` while its way is not known.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * Where a Glimpse sets `unit`, an enemy of the owner, down while it is on its way there; none
	 * else. The game shows the spot and the travel on the end's particle, as the Glimpse takes.
	 * @example
	 * const spot = glimpse.ReturnOf(enemy)
	 * if (spot !== undefined) {
	 * 	kineticField.UseAbility(spot)
	 * }
	 */
	public ReturnOf(unit: Unit): Nullable<Vector3>
	/**
	 * Game time a Glimpse sets `unit`, an enemy of the owner, down at its spot (`ReturnOf`) - the
	 * latest one, past too: once the unit is back, the time it came back. -Infinity for none seen.
	 */
	public ReturnTime(unit: Unit): number
	/**
	 * A cast sends one unit back, and one particle shows it: a second particle is of another cast,
	 * not seen going off yet, and counts from now.
	 */
	public SetOffAt(travel: number, particle: NetworkedParticle): number
	/**
	 * Where a Glimpse whose cast point ends at game `time`, now by default, sends `unit`: the
	 * oldest of the spots the game keeps of it, 4.25 to 4.5 seconds back. A time up to 4 seconds
	 * ahead may be asked. None for a spot the client could not see: of a hero out of sight it knows
	 * the place its teleport set off from, and its fountain once dead.
	 * @example
	 * const spot = glimpse.SpotOf(enemy, GameState.RawGameTime + timeline.CastEnd)
	 */
	public SpotOf(unit: Unit, time?: number, out?: Vector3): Nullable<Vector3>
	/**
	 * Game time by which the cast point of a Glimpse must end to still send `unit` into its base
	 * (`DotaMap.IsInBase`), when one ending at `time`, now by default, does: a hero that teleported
	 * out, bought back or came back to life less than 4.5 seconds ago. Infinity while it is in the
	 * base yet, -Infinity when the Glimpse sends it elsewhere or its spot is not known.
	 * @example
	 * const left = glimpse.BaseUntil(enemy) - GameState.RawGameTime
	 */
	public BaseUntil(unit: Unit, time?: number): number
}
