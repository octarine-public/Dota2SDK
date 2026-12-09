// AUTO-GENERATED - do not edit.
/** The Mystery Shuffle's own rules: what its boxes hold and how they are shuffled. */
declare class dark_carnival_mystery_box_arena extends Ability {
	/** How many boxes a hero may open. */
	public get OpenTries(): number
	/**
	 * How much a prize gives: the gold of a gold bag, the big or the small one by the model `scale`
	 * the game shows it at, and the attributes of a tome; 0 for any other prize.
	 */
	public PrizeAmount(prize: EDarkCarnivalMysteryBoxPrize, scale: number): number
}
