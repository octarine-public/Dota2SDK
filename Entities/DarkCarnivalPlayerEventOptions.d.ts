// AUTO-GENERATED - do not edit.
/**
 * What a Dark Carnival event NPC offers one player (`DarkCarnivalEventNPC.GetPlayerOptions`). It is
 * what the server sent when the list was read.
 */
declare class DarkCarnivalPlayerEventOptions {
	/** The player's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/** Whether the player took one of {@link Options}; a dismiss does not count. */
	public readonly HasInteracted: boolean
	/** The choices, in the order `DarkCarnivalSDK.PickEventOption` counts them. */
	public readonly Options: readonly DarkCarnivalEventOption[]
}
