// AUTO-GENERATED - do not edit.
/**
 * One objective of a Dark Carnival stage for a player, an entry of
 * `DarkCarnivalLogicEntity.StageObjectives`. A getter answers `""` or false for a field the server
 * has not sent.
 */
declare class DarkCarnivalStageObjective {
	/** The entry's networked fields as the server sent them, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/** The objective's localization token (`#…`). */
	public get LocToken(): string
	/** The token of what the objective names as its target; empty for none. */
	public get LocTarget(): string
	/** Whether the objective opens only once the player has met the one before it. */
	public get RequiresPrevious(): boolean
	/** Whether the player has done what the objective asks. */
	public get IsComplete(): boolean
	/** Whether the player can no longer meet the objective. */
	public get IsFailed(): boolean
}
