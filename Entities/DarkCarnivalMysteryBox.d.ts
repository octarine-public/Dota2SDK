// AUTO-GENERATED - do not edit.
/** The mystery box sideshow of a Dark Carnival match: the ringmaster's boxes shuffled, then opened. */
declare class DarkCarnivalMysteryBox extends DarkCarnivalEventRound {
	/** The part of the game it is in, as the game numbers it. */
	public readonly Phase: number
	/** The coins found in the boxes so far. */
	public readonly CoinsFound: number
	/** The gold each player found, by player ID. */
	public readonly GoldFound: number[]
	/**
	 * Whether the game still waits for the heroes on the arena's plates
	 * (`DarkCarnivalSDK.MysteryBoxPlates`) while the round is set up; once they all stand there,
	 * it moves them in among the boxes and shows the shuffle.
	 */
	public get IsWaiting(): boolean
}
