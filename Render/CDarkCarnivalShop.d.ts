// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival shop the shopkeeper opens over the HUD (`DarkCarnivalPlayerData.IsShopOpen`):
 * the cards of the offers in `DarkCarnivalPlayerData`, in the order of its lists, and the gold the
 * game asks for them. The rectangles are undefined while the shop is shut. The prices are read off
 * the shop's own labels, so every discount, blessing and ascension the game applied is in them.
 */
interface CDarkCarnivalShop extends CHUDSection {
	/** True while the game shows the shop. */
	get IsOpen(): boolean
	/** The whole shop but its tab and its close button. */
	get Frame(): Nullable<Rectangle>
	/** The tab with the shop's sign, on the left of {@link CDarkCarnivalShop.Frame}. */
	get Tab(): Nullable<Rectangle>
	/** The button that shuts the shop, on the top right corner of {@link CDarkCarnivalShop.Frame}. */
	get Close(): Nullable<Rectangle>
	/** The card of slot `slot` of `DarkCarnivalPlayerData.ShopItems`. */
	Slot(slot: number): Nullable<Rectangle>
	/** The pin button on the card of slot `slot`. */
	SlotLock(slot: number): Nullable<Rectangle>
	/**
	 * Row `row` of the card of slot `slot`: one for each entry of
	 * `DarkCarnivalShopItemTree.RecipeComponents`, in its order
	 * (`DarkCarnivalShopItemTree.RecipeComponentIndex` gives a component's), then one for the
	 * recipe while it costs gold.
	 */
	Row(slot: number, row: number): Nullable<Rectangle>
	/**
	 * The card of recipe `index` of `DarkCarnivalPlayerData.Recipes`, under the slots: a recipe
	 * the player's items can be crafted with.
	 */
	Recipe(index: number): Nullable<Rectangle>
	/** The card of scroll `index` of `DarkCarnivalPlayerData.EnchantmentScrollOffers`. */
	EnchantmentScroll(index: number): Nullable<Rectangle>
	/** The pin button over the enchantment scrolls. */
	get EnchantmentScrollLock(): Nullable<Rectangle>
	/** The card of offer `index` of `DarkCarnivalPlayerData.LimitedTimeOffers`. */
	LimitedTimeOffer(index: number): Nullable<Rectangle>
	/** The card that sells a life. */
	get Life(): Nullable<Rectangle>
	/** The reroll button. */
	get Reroll(): Nullable<Rectangle>
	/**
	 * The gold the card of slot `slot` still asks for its item: the rows not bought yet and the
	 * recipe. Undefined while the shop is shut or shows no such card. Main thread only.
	 */
	SlotPrice(slot: number): Nullable<number>
	/**
	 * The price row `row` ({@link CDarkCarnivalShop.Row}) of the card of slot `slot` shows.
	 * Undefined while the shop is shut, for a row the player owns, and for no such row. Main
	 * thread only.
	 */
	RowPrice(slot: number, row: number): Nullable<number>
	/**
	 * The price of recipe `index` of `DarkCarnivalPlayerData.Recipes`. Undefined while the shop is
	 * shut or shows no such recipe. Main thread only.
	 */
	RecipePrice(index: number): Nullable<number>
	/**
	 * The price of scroll `index` of `DarkCarnivalPlayerData.EnchantmentScrollOffers`. Undefined
	 * while the shop is shut or shows no such scroll. Main thread only.
	 */
	EnchantmentScrollPrice(index: number): Nullable<number>
	/**
	 * The price of offer `index` of `DarkCarnivalPlayerData.LimitedTimeOffers`. Undefined while
	 * the shop is shut or shows no such offer. Main thread only.
	 */
	LimitedTimeOfferPrice(index: number): Nullable<number>
	/**
	 * The price of a life. Undefined while the shop is shut or the player has as many lives as
	 * the shop sells. Main thread only.
	 */
	get LifePrice(): Nullable<number>
	/**
	 * The price of a reroll, 0 while free rerolls are left
	 * (`DarkCarnivalPlayerData.FreeRerollsRemaining`). Undefined while the shop is shut. Main
	 * thread only.
	 */
	get RerollPrice(): Nullable<number>
	DebugDraw(): void
}
