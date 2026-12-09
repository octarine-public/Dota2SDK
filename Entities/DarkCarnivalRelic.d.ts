// AUTO-GENERATED - do not edit.
/**
 * A relic a Dark Carnival player holds (`DarkCarnivalPlayerData.Relics`). It is what the server
 * sent when the list was read.
 */
declare class DarkCarnivalRelic {
	/** The relic's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/** The relic item's handle. */
	public readonly RelicHandle: number
	/** The relic item {@link RelicHandle} names; `undefined` while it names none on this client. */
	public get Relic(): Nullable<Item>
}
