// AUTO-GENERATED - do not edit.
/**
 * A Proximity Mine: armed `activation_delay` after it was planted, it primes as an enemy comes within
 * its `radius`, showing itself to it, and goes off `proximity_threshold` later.
 */
declare class modifier_techies_land_mine extends Modifier {
	/**
	 * Game time an enemy's mine was heard or seen to prime: armed, it comes in sight a moment after its
	 * sound. `Infinity` before, once it goes out of sight again, as the game starts it over once nobody
	 * is within its `radius`, once its blast has not come, and for a mine of our side, whose priming
	 * nothing shows.
	 */
	public PrimedAt: number
	public get IsPurgable(): boolean
	/** The blast of a primed mine, `proximity_threshold` after it primed (`PrimedAt`). */
	public get StrikesAt(): number
	public PostDataUpdate(): void
	/** Notes that the mine was heard to prime at the game time `time`. */
	public Primed(time: number): void
	/** How many times its damage `mine` deals: more by `bonus_mine_damage_pct` under a Minefield Sign. */
	public static SignFactor(mine: Unit): number
}
