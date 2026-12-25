// AUTO-GENERATED - do not edit.
/** Arena of Blood's aura on an enemy in or near the arena: it says where the arena stands. */
declare class modifier_mars_arena_of_blood_leash extends Modifier {
	/** Notes a spear of an arena that struck the unit of index `victim` now. */
	public static Struck(victim: number): void
	/** The arena thinker that carries the aura, Mars when the thinker is not networked. */
	public get LeashAnchor(): Nullable<Vector3>
	public get LeashRadius(): number
	/**
	 * The next spear off the arena's wall: `spear_damage` once the bearer, inside, gets within its
	 * hull and `spear_distance_from_wall` of it, a bearer struck again no sooner than
	 * `spear_attack_interval` later. A spear pushes it off the wall, so one is told at a time, and
	 * none through the push. None while Mars's own spear carries the bearer, nor before the stun of
	 * one that pinned it is over. Of an arena not seen, or at a bearer struck by one spear after
	 * another, the spear after the last one that struck it (`SpearAgain`).
	 */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
}
