// AUTO-GENERATED - do not edit.
/**
 * A box of the Mystery Shuffle: shown with its prize, shuffled, then opened. The game names its
 * {@link BoxState}s only in its compiled code. An open box has 5: a box a hero opens has 4 while
 * the hero channels, then 5, and so does every box the game opens at the round's end.
 */
declare class npc_dota_dark_carnival_ringmaster_box extends Unit {
	/** The box's state, as the game numbers it. */
	public readonly BoxState: number
	/** Whether the boxes stopped shuffling. */
	public readonly IsDoneShuffling: boolean
	/** Whether the box has been opened. */
	public get IsOpen(): boolean
	/**
	 * What the box holds, as the game showed it on the box before the shuffle; `undefined` until
	 * shown. The box keeps it wherever the shuffle takes it.
	 * @example
	 * const gold = box.Prize === EDarkCarnivalMysteryBoxPrize.GoldBag ? box.PrizeAmount : 0
	 */
	public get Prize(): Nullable<EDarkCarnivalMysteryBoxPrize>
	/** How much its prize gives: the gold of a gold bag, the attributes of a tome; else 0. */
	public get PrizeAmount(): number
}
