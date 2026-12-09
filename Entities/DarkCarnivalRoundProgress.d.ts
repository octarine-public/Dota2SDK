// AUTO-GENERATED - do not edit.
/**
 * The stars a Dark Carnival round gave the party (`DOTADarkCarnivalGameMode.RoundProgress`). It is
 * what the server sent when the list was read.
 */
declare class DarkCarnivalRoundProgress {
	/** The round's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/** The stars earned; -1 for a room that gives none, such as the starting room. */
	public readonly StarsEarned: number
	/** The stars the round could give; 0 for a room that gives none. */
	public readonly MaxStars: number
}
