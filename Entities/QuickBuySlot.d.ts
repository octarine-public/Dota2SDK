// AUTO-GENERATED - do not edit.
/**
 * One slot of a player's quick-buy, from `Player.ItemSlots`. The getters read the server's
 * latest values for the slot.
 */
declare class QuickBuySlot {
	/** The slot's networked fields, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/**
	 * Ability id of the slot's item, the id `AbilityData.GetAbilityNameByID` takes; -1 before
	 * the server sends it.
	 */
	public get AbilityID(): number
	/** The top-level item number the server sends for the slot; -1 before it does. */
	public get TopLevelItem(): number
	/**
	 * Ability id of the slot's top-level item, the id `AbilityData.GetAbilityNameByID` takes;
	 * -1 before the server sends it.
	 */
	public get TopLevelItemAbilityID(): number
	/**
	 * Whether and where the slot's item can be bought now, as a `QuickBuyPurchasable`;
	 * `QUICK_BUY_PURCHASABLE_INVALID` before the server sends it.
	 */
	public get PurchasableState(): QuickBuyPurchasable
	/** Whether the server has the slot's item marked for buying; false before it sends that. */
	public get MarkedForBuy(): boolean
	/**
	 * The accumulated purchasable state the server sends for the slot, a `QuickBuyPurchasable`;
	 * `QUICK_BUY_PURCHASABLE_INVALID` before it does.
	 */
	public get PurchasableAccumState(): QuickBuyPurchasable
}
