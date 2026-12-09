// AUTO-GENERATED - do not edit.
/**
 * An item the Dark Carnival affix manager keeps for its owner outside the inventory, such as the
 * affix of a bought enchantment scroll until it goes into a socket
 * (`DarkCarnivalAffixManager.StashedItems`). It is what the server sent when the list was read.
 */
declare class DarkCarnivalStashedItem {
	/** The item's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/** The handle of the unit the item belongs to. */
	public readonly OwnerHandle: number
	/** The item's handle. */
	public readonly ItemHandle: number
	/** The unit {@link OwnerHandle} names; `undefined` while it names none on this client. */
	public get Owner(): Nullable<Unit>
	/** The item {@link ItemHandle} names; `undefined` while it names none on this client. */
	public get Item(): Nullable<Item>
}
