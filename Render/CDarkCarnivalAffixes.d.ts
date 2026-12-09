// AUTO-GENERATED - do not edit.
/**
 * Where a Dark Carnival match shows the local hero's affixes: the pile beside the inventory of
 * those waiting in the stash, and the grid that opens to put one into a socket
 * (`DarkCarnivalSDK.MoveAffix`). The grid holds a cell for each inventory slot, backpack
 * included, and in each cell the sockets of the item in that slot.
 */
interface CDarkCarnivalAffixes extends CHUDSection {
	/** True while the grid that puts an affix into a socket is open. */
	get IsGridOpen(): boolean
	/**
	 * The image of the local hero's `index`th affix waiting in the stash, in the order of
	 * `DarkCarnivalAffixManager.StashedItems` with the other players' left out. Undefined while
	 * the pile shows no such affix.
	 */
	Stashed(index: number): Nullable<Rectangle>
	/**
	 * The grid's cell of inventory slot `slot` (`DOTAScriptInventorySlot`), backpack included.
	 * Undefined while the grid is shut.
	 */
	Cell(slot: number): Nullable<Rectangle>
	/**
	 * Socket `socket` of the item in inventory slot `slot` in the grid, the index
	 * `DarkCarnivalItemSockets.AffixHandles` gives it. Undefined while the grid is shut.
	 */
	Socket(slot: number, socket: number): Nullable<Rectangle>
	DebugDraw(): void
}
