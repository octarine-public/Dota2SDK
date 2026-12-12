// AUTO-GENERATED - do not edit.
/** The tightrope sideshow of a Dark Carnival match: heroes walk ropes and pick up coins. */
declare class DarkCarnivalTightRope extends DarkCarnivalEventRound {
	/** Each player's walk, by player ID. */
	public readonly WalkerStates: EDarkCarnivalTightRopeWalk[]
	/** The lives each player has left, by player ID. */
	public readonly WalkerLives: number[]
	/** The gold each player picked up in coins, by player ID. */
	public readonly CoinGold: number[]
	/** The ropes; a new array after each change. */
	public get Ropes(): readonly DarkCarnivalTightRopeSegment[]
}
