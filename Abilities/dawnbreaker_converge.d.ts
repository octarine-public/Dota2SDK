// AUTO-GENERATED - do not edit.
/**
 * Converge: Dawnbreaker and her hammer out fly to each other and meet between - she at
 * `travel_speed_pct` of the hammer's speed, the two meeting midway.
 */
declare class dawnbreaker_converge extends Ability {
	/**
	 * Where a Converge cast now sets Dawnbreaker down, into `out`; false while no hammer of hers is
	 * out (`dawnbreaker_celestial_hammer.HammerAt`).
	 * @example
	 * if (converge.LandingAt(spot) && spot.Distance2D(enemy.Position) <= attackRange) {
	 * 	hero.CastNoTarget(converge)
	 * }
	 */
	public LandingAt(out: Vector3): boolean
	/**
	 * The part of the way to her hammer she flies before they meet (`LandingAt`): a half, as fast
	 * as it.
	 * @example
	 * const throwTo = (distance - fightRange) / converge.Share
	 */
	public get Share(): number
	/** It takes her to where she and her hammer meet (`LandingAt`). */
	public get MovesCaster(): boolean
	/** Her part (`Share`) of the way to a hammer thrown as far as it goes. */
	public get MoveLength(): number
	/** It takes her toward her hammer, out already (`MovesTo`). */
	public get NeedsAnchor(): boolean
	/** That one spot; none while no hammer of hers is out. */
	public MovesTo(caster: Unit): Nullable<readonly Vector3[]>
	/** `travel_speed_pct` of her hammer's speed. */
	public get RideSpeed(): number
	/** Her flight there at `RideSpeed`, wherever it is aimed. */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
}
