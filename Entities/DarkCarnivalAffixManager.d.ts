// AUTO-GENERATED - do not edit.
/**
 * Where a Dark Carnival match keeps its affixes (`DOTADarkCarnivalGameMode.AffixManager`): what
 * sits in each item's sockets and what waits outside the inventory.
 */
declare class DarkCarnivalAffixManager extends Entity {
	/** The sockets of every item that has them; a new array after each change. */
	public get ItemSockets(): readonly DarkCarnivalItemSockets[]
	/** The items kept outside their owners' inventories; a new array after each change. */
	public get StashedItems(): readonly DarkCarnivalStashedItem[]
}
