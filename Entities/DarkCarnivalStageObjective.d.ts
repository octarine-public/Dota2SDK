// AUTO-GENERATED - do not edit.
/**
 * A step a Dark Carnival room asks of a player, shown in the HUD's task list
 * (`DarkCarnivalLogicEntity.GetStageObjectives`). It is what the server sent when the list was
 * read.
 */
declare class DarkCarnivalStageObjective {
	/** The step's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/**
	 * The localization token of the step: `#DarkCarnival_StageObjective_` and its kind, such as
	 * `ClaimDoorPrize`, `GoShopping`, `TalkToEventNPC`, `StandOnPressurePlate`, `Survive` or
	 * `GetBackstage`.
	 */
	public readonly LocToken: string
	/** What the step asks, read from {@link LocToken}. */
	public readonly Kind: EDarkCarnivalStageObjective
	/**
	 * The name of what the step is about, such as the unit name of the event character to talk to
	 * (`TalkToEventNPC`); empty when it names none.
	 */
	public readonly LocTarget: string
	/** Whether the step opens only once the one before it is complete. */
	public readonly RequiresPrevious: boolean
	/** Whether the player did it. */
	public readonly IsComplete: boolean
	/** Whether the player can no longer do it. */
	public readonly IsFailed: boolean
}
