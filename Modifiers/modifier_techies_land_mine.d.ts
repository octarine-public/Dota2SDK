// AUTO-GENERATED - do not edit.
/**
 * A Proximity Mine: armed `activation_delay` after it was planted, it primes as an enemy comes within
 * its `radius`, showing itself to it, and goes off `proximity_threshold` later.
 */
declare class modifier_techies_land_mine extends Modifier {
	/**
	 * Game time an enemy's mine was seen to prime: in sight and armed. `Infinity` while it is out of
	 * sight, as the game starts it over once nobody is within its `radius`, and for a mine of our side,
	 * whose priming nothing shows.
	 */
	public PrimedAt: number
	public get IsPurgable(): boolean
	public PostDataUpdate(): void
}
