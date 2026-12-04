// AUTO-GENERATED - do not edit.
/**
 * What a Dark Carnival event NPC offers one player, an entry of `DarkCarnivalEventNPC.Offers`:
 * the choices, readable before the player talks to the NPC.
 */
declare class DarkCarnivalEventOffer {
	/** The entry's networked fields as the server sent them, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/** The choices in the order the dialog lists them. */
	public readonly Options: DarkCarnivalEventOption[]
	/** Whether the player has talked to the NPC. */
	public get HasInteracted(): boolean
}
