// AUTO-GENERATED - do not edit.
/**
 * An optional objective of a Dark Carnival round: lead a VIP to its waypoints, where it mines
 * crystals.
 */
declare class DarkCarnivalEscortObjective extends DarkCarnivalOptionalObjective {
	/** How far the escort has come. */
	public readonly Progress: number
	/** The waypoints the VIP reached. */
	public readonly WaypointsCompleted: number
	/** How many waypoints the VIP has to reach. */
	public readonly WaypointsTotal: number
	/** Whether the VIP is busy at a waypoint. */
	public readonly IsWorkingAtWaypoint: boolean
	/** The ID of the player the VIP follows; -1 while it follows none. */
	public readonly LeaderPlayerID: number
	/** The crystals mined, a bit for each. */
	public readonly CrystalsMinedMask: number
	/** The crystal being mined; -1 for none. */
	public readonly MiningCrystal: number
	/** How far the mining of {@link MiningCrystal} has come. */
	public readonly MiningProgress: number
	/** The waypoints the VIP mines its crystals at, in no order. */
	public get Waypoints(): readonly Unit[]
}
