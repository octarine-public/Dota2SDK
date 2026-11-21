// AUTO-GENERATED - do not edit.
/**
 * A unit's item slots (`Unit.Inventory`) by `DOTAScriptInventorySlot`: main slots 1 to 6,
 * backpack 7 to 9, stash 1 to 6, the TP scroll and the neutral slot. While the owner's facet is
 * `lone_druid_bear_necessities`, the main slots are 1 to 3 and the backpack runs 4 to 9. An empty
 * slot reads as `undefined`, and every list but `TotalItems` leaves it out.
 */
interface Inventory {
	/** The unit whose slots these are. */
	readonly Owner: Unit
	/**
	 * Every slot's item by `DOTAScriptInventorySlot`, `undefined` for an empty one: the owner's own
	 * array (`Unit.TotalItems`), to read and not to modify.
	 */
	get TotalItems(): Nullable<Item>[]
	/** The item in the TP scroll slot, `undefined` when it is empty. */
	get TPScroll(): Nullable<Item>
	/** The item in the neutral slot, `undefined` when it is empty. */
	get NeutralItem(): Nullable<Item>
	/**
	 * The items of the main slots in slot order, then the TP scroll and the neutral item. A new
	 * array on each read.
	 */
	get Items(): Item[]
	/** Whether one of `Items` channels, the list not built. */
	get IsChanneling(): boolean
	/** The items of the backpack slots in slot order; empty when the owner is no longer valid. */
	get Backpack(): Item[]
	/** The items of the stash slots in slot order; empty when the owner is no longer valid. */
	get Stash(): Item[]
	/** The empty main slots in order; none when the owner is no longer valid. */
	get FreeSlotsInventory(): DOTAScriptInventorySlot[]
	/** The empty backpack slots in order; none when the owner is no longer valid. */
	get FreeSlotsBackpack(): DOTAScriptInventorySlot[]
	/** The empty stash slots in order; none when the owner is no longer valid. */
	get FreeSlotsStash(): DOTAScriptInventorySlot[]
	/** Whether a main slot holds an item; false when the owner is no longer valid. */
	get HasAnyItemInventory(): boolean
	/** Whether a backpack slot holds an item; false when the owner is no longer valid. */
	get HasAnyItemBackpack(): boolean
	/** Whether a stash slot holds an item; false when the owner is no longer valid. */
	get HasAnyItemStash(): boolean
	/** Whether a main slot is empty; false when the owner is no longer valid. */
	get HasFreeSlotsInventory(): boolean
	/** Whether a backpack slot is empty; false when the owner is no longer valid. */
	get HasFreeSlotsBackpack(): boolean
	/** Whether a stash slot is empty; false when the owner is no longer valid. */
	get HasFreeSlotsStash(): boolean
	/** The item in `slot`, `undefined` when it is empty. */
	GetItem(slot: DOTAScriptInventorySlot): Nullable<Item>
	/**
	 * The slot `item` was last seen in (`Item.ItemSlot`), `undefined` when the owner is no longer
	 * valid. Whether `item` is the owner's is not checked.
	 */
	GetItemSlot(item: Item): Nullable<DOTAScriptInventorySlot>
	/**
	 * The items in slots `start` to `end` in slot order, both included and capped at the neutral
	 * slot. Empty when `start` is past `end` or the owner is no longer valid.
	 */
	GetItems(start: DOTAScriptInventorySlot, end: DOTAScriptInventorySlot): Item[]
	/**
	 * The empty slots from `start` to `end`, both included and capped at the neutral slot; none
	 * when the owner is no longer valid.
	 */
	GetFreeSlots(start: DOTAScriptInventorySlot, end: DOTAScriptInventorySlot): DOTAScriptInventorySlot[]
	/**
	 * Whether a slot from `start` to `end`, both included and capped at the neutral slot, holds an
	 * item; false when the owner is no longer valid.
	 */
	HasAnyItem(start: DOTAScriptInventorySlot, end: DOTAScriptInventorySlot): boolean
	/**
	 * Whether a slot from `start` to `end` is empty, both included and capped at the neutral slot;
	 * false when the owner is no longer valid.
	 */
	HasFreeSlot(start: DOTAScriptInventorySlot, end: DOTAScriptInventorySlot): boolean
	/**
	 * Whether at least `howMany` slots from `start` to `end` are empty, both included and capped at
	 * the neutral slot; false when the owner is no longer valid.
	 */
	HasFreeSlots(start: DOTAScriptInventorySlot, end: DOTAScriptInventorySlot, howMany: number): boolean
	/** Whether `GetItemByName` finds an item for `name` and `includeBackpack`. */
	HasItemInInventory(name: string | RegExp, includeBackpack?: boolean): boolean
	/**
	 * How many items in all of the owner's slots, stash included, belong to `player`
	 * (`Item.PlayerOwnerID`), the local player by default; 0 without a player.
	 */
	CountItemByOtherPlayer(player?: Nullable<Player>): number
	/**
	 * The first item of `Items`, then of `Backpack` with `includeBackpack`, named `name` or, for a
	 * RegExp, whose name it matches. `undefined` when none is or the owner is no longer valid.
	 */
	GetItemByName(name: string | RegExp, includeBackpack?: boolean): Nullable<Item>
	/**
	 * The first item of `Items`, then of `Backpack` with `includeBackpack`, that is a `class_`;
	 * `undefined` when none is or the owner is no longer valid.
	 */
	GetItemByClass<T extends Item>(class_: Constructor<T>, includeBackpack?: boolean): Nullable<T>
	/**
	 * The items of `Items`, then of `Backpack` with `includeBackpack`, whose name is one of
	 * `names`; empty when the owner is no longer valid.
	 */
	GetItemsByNames(names: string[], includeBackpack?: boolean): Item[]
	/**
	 * The items of `Items`, then of `Backpack` with `includeBackpack`, that are one of `classes`;
	 * empty when the owner is no longer valid.
	 */
	GetItemsByClasses<T extends Item>(classes: Constructor<T>[], includeBackpack?: boolean): T[]
}
