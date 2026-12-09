// AUTO-GENERATED - do not edit.
/**
 * A room or event of a Dark Carnival match and the steps it asks of each player. Only the room
 * the party is in holds any: the starting room, then each round's arena, then the airlock behind
 * it; a sideshow asks none.
 * @example
 * const playerID = LocalPlayer?.PlayerID ?? -1
 * for (const room of EntityManager.GetEntitiesByClass(DarkCarnivalLogicEntity)) {
 * 	const next = room.GetStageObjectives(playerID).find(step => !step.IsComplete)
 * 	if (next !== undefined) {
 * 		console.log(next.LocToken)
 * 	}
 * }
 */
declare class DarkCarnivalLogicEntity extends Entity {
	/** Each player's steps in order, indexed by player ID; a new array after each change. */
	public get StageObjectives(): readonly (readonly DarkCarnivalStageObjective[])[]
	/** {@link StageObjectives} of `playerID`; empty when the room asks nothing of the player. */
	public GetStageObjectives(playerID: number): readonly DarkCarnivalStageObjective[]
}
