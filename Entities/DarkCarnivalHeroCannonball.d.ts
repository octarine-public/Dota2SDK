// AUTO-GENERATED - do not edit.
/** The hero cannonball sideshow of a Dark Carnival match: heroes fired from cannons at targets. */
declare class DarkCarnivalHeroCannonball extends DarkCarnivalEventRound {
	/** Where each player is in the game, by player ID, as the game numbers it. */
	public readonly PlayerStates: number[]
	/** Each player's points, by player ID. */
	public readonly Points: number[]
	/** The plain targets each player hit, by player ID. */
	public readonly NormalTargetsHit: number[]
	/** The golden targets each player hit, by player ID. */
	public readonly GoldenTargetsHit: number[]
	/** The red targets each player hit, by player ID. */
	public readonly RedTargetsHit: number[]
}
