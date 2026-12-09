// AUTO-GENERATED - do not edit.
/** An optional objective of a Dark Carnival round: channel two outposts until both are captured. */
declare class DarkCarnivalChannelObjective extends DarkCarnivalOptionalObjective {
	/** How far the first outpost's channel has come. */
	public readonly FirstOutpostProgress: number
	/** How far the second outpost's channel has come. */
	public readonly SecondOutpostProgress: number
	/** The players channelling the first outpost, a bit for each player ID. */
	public readonly FirstOutpostChannelerMask: number
	/** The players channelling the second outpost, a bit for each player ID. */
	public readonly SecondOutpostChannelerMask: number
}
