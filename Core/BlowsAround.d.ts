// AUTO-GENERATED - do not edit.
/**
 * The blows a buff deals every unit within a circle round its bearer, as `Modifier.BlowsAround`
 * fills it in for one unit - whether or not the unit stands in the circle now: what a place near
 * the bearer costs.
 * @example
 * const blows = new BlowsAround()
 * for (const shield of Modifier.DamagersAround) {
 * 	if (shield.BlowsAround(hero, blows)) {
 * 		// staying within blows.Reach of shield.Parent costs blows.Damage each blows.Interval
 * 	}
 * }
 */
declare class BlowsAround {
	/** How far from the bearer the blows reach the unit. */
	public Reach: number
	/** Damage the next blow deals the unit. */
	public Damage: number
	/** Seconds between two blows. */
	public Interval: number
	/** Game time the next blow lands. */
	public NextAt: number
	/** Game time the last blow is due by; `Infinity` for a buff with no end. */
	public EndsAt: number
}
