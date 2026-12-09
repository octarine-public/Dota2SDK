// AUTO-GENERATED - do not edit.
/**
 * An item's affix sockets in a Dark Carnival match (`DarkCarnivalAffixManager.ItemSockets`). It
 * is what the server sent when the list was read.
 */
declare class DarkCarnivalItemSockets {
	/** The item's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/** The item's handle. */
	public readonly ItemHandle: number
	/**
	 * The handle of the affix in each socket, `EntityManager.INVALID_HANDLE` for an empty one; a
	 * socket's index here is the one `DarkCarnivalSDK.MoveAffix` takes.
	 */
	public readonly AffixHandles: readonly number[]
	/** The item {@link ItemHandle} names; `undefined` while it names none on this client. */
	public get Item(): Nullable<Item>
}
