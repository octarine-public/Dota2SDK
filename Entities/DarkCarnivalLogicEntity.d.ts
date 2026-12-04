// AUTO-GENERATED - do not edit.
/**
 * The logic of one room of a Dark Carnival run, placed in the room: among others, the stage
 * objectives each player has there.
 */
declare class DarkCarnivalLogicEntity extends Entity {
	/**
	 * Each player's objectives in the room, indexed by player ID, in the order the HUD lists them;
	 * a new array on each update.
	 */
	public StageObjectives: DarkCarnivalStageObjective[][]
}
