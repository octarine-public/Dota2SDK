// AUTO-GENERATED - do not edit.
/**
 * Madness: Bex's innate. His hits and spells build madness on an enemy
 * (`modifier_bex_madness_tracker`), and at `max_madness` it goes mad for `debuff_duration`
 * (`modifier_bex_madness_debuff`): muted and silenced, it attacks an ally by it or, with none,
 * itself, `attack_speed` faster. Each such attack lands `attack_damage_pct` percent of its attack
 * damage and `bonus_magic_damage` on what it hits.
 */
declare class bex_madness extends Ability {
	/**
	 * The game time an attack `projectile` a mad unit launched at itself lands on it: the first
	 * tick on which its flight at `Speed` from where it is (`Position`) to `TargetLoc` is over -
	 * a fixed point `fake_self_attack_lifetime` of such a flight ahead of the unit as it launched,
	 * where the blow lands on the unit wherever it stands by then.
	 */
	public static SelfHitAt(projectile: TrackingProjectile): number
	/** The madness that drives a unit mad: `max_madness`. */
	public get MaxMadness(): number
	/** Seconds a unit stays mad: `debuff_duration`. */
	public get MadFor(): number
	/**
	 * Seconds between the attacks `unit` launches while mad, `attack_speed` faster than now;
	 * `Infinity` for a unit with no base attack time.
	 */
	public AttackEvery(unit: Unit): number
	/** Seconds from the start of an attack `unit` makes while mad to its launch. */
	public AttackPointOf(unit: Unit): number
	/**
	 * What an attack `unit` launches at itself while mad lands on it: `bonus_magic_damage` and
	 * `attack_damage_pct` percent of its own attack through its own armor.
	 */
	public SelfHitOn(unit: Unit): number
	/**
	 * Seconds from the launch of an attack `unit` makes at itself while mad, standing as it stands
	 * now, to its blow, the soonest and the latest: the flight at Bex's `AttackProjectileSpeed` to
	 * the point `fake_self_attack_lifetime` of it ahead of the unit, from where the unit's attack
	 * attachment sets off at the attack point (`Unit.GetProjectileStartingPosition`) in each of its
	 * attack animations - the game cycles through them. Both 0 without Bex.
	 */
	public SelfFlights(unit: Unit): readonly number[]
	/**
	 * Adds to `out` the blow of an attack `unit` launches at itself at game time `launched`, on a
	 * tick, while mad: `SelfHitOn`, landing when its projectile reaches its end (`SelfHitAt`) once the client
	 * has it, and before that from the first tick after `flights` (`SelfFlights`) the soonest past
	 * the launch to the first after the latest.
	 */
	public SelfHit(out: IncomingDamageEntry[], unit: Unit, launched: number, flights: readonly number[]): void
	/**
	 * The attack projectile `unit` launched at itself at game time `launched`, on a tick, while
	 * mad: the one from it the game launched on that tick with no target; `undefined` while the client has none.
	 */
	public SelfProjectileOf(unit: Unit, launched: number): Nullable<TrackingProjectile>
}
