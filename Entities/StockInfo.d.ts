// AUTO-GENERATED - do not edit.
/**
 * One entry of the shop's stock, from `GameRules.StockInfo`: an item, the team it is stocked
 * for, how many are in stock and the restock timers. The getters read the server's latest
 * values for the entry; one with no default of its own is `undefined` for a field the server
 * has not sent.
 */
declare class StockInfo {
	/** The entry's networked fields, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/**
	 * Ability id of the item, the id `AbilityData.GetAbilityNameByID` takes; -1 before the
	 * server sends it.
	 */
	public get AbilityID(): number
	/** The player id the server sends with the entry. */
	public get PlayerID(): Nullable<number>
	/** The item's initial stock duration, as the server sends it. */
	public get InitStockDuration(): Nullable<number>
	/** The item's restock duration, as the server sends it. */
	public get StockDuration(): Nullable<number>
	/** The time the server keeps for the item's restock timer. */
	public get StockTime(): Nullable<number>
	/** The most of the item the stock holds. */
	public get MaxCount(): Nullable<number>
	/** The team the stock is counted for. */
	public get Team(): Nullable<Team>
	/** Whether at least one is in stock: {@link StockCount} above 0; false before it is sent. */
	public get IsAvalible(): boolean
	/** How many of the item are in stock. */
	public get StockCount(): Nullable<number>
	/** Always `undefined`: the server's stock entry has no such field. */
	public get PlayerNumber(): Nullable<number>
	/** The item's count of delayed bonus stock, as the server sends it. */
	public get BonusDelayedStockCount(): Nullable<number>
	/** The item's `AbilityData`; `AbilityData.empty` when {@link AbilityID} names no known item. */
	public GetAbilityData(): AbilityData
	/** The item's name from {@link AbilityID}; an empty string for an id the game does not list. */
	public GetAbilityName(): string
}
