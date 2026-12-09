// AUTO-GENERATED - do not edit.
/**
 * An item the Dark Carnival shop offers one player, with the affix rolled on it; a list of them is
 * on `DarkCarnivalPlayerData`. An enchantment scroll's item is the affix it sockets. It is what the
 * server sent when the list was read.
 */
declare class DarkCarnivalShopItem {
	/** The item's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/** The item's ability ID; -1 for none. */
	public readonly ItemID: number
	/**
	 * The ability ID of the affix rolled on the item; -1 for none. On an item of the eldritch
	 * rarity it is an eldritch affix (`DarkCarnivalAffix.IsEldritch`), and the shop asks only the
	 * item's own price.
	 */
	public readonly AffixID: number
	/** The level of {@link AffixID}, or of the affix an enchantment scroll sockets. */
	public readonly AffixLevel: number
	/**
	 * The ability ID of an eldritch affix the item carries beside {@link AffixID}, a penalty that
	 * comes with it; -1 for none.
	 */
	public readonly EldritchAffixID: number
	/**
	 * The ID of its rarity in the game's `scripts/dark_carnival_game_mode_item_rarity.vdata`, which
	 * bounds the level of its affix.
	 */
	public readonly RarityID: number
	/** The percent taken off its price. */
	public readonly PriceDiscount: number
	/** Whether the player bought it. */
	public readonly IsBought: boolean
	/** The item's name: `item_blink`; `undefined` while {@link ItemID} names none. */
	public get ItemName(): Nullable<string>
	/** The affix's name; `undefined` while {@link AffixID} names none. */
	public get AffixName(): Nullable<string>
}
