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
	/**
	 * The panel of the card {@link CDarkCarnivalShop.Slot} measures, for a script's own panels to
	 * go under. Undefined while the shop is shut or shows no such card. Main thread only.
	 * @example
	 * const card = GUIInfo.DarkCarnivalShop.SlotPanel(0)
	 * const note = card?.FindChild("my_note") ?? card?.CreateChild("Label", "my_note")
	 */
	SlotPanel(slot: number): Nullable<Panel>
	/**
	 * The panel of the row {@link CDarkCarnivalShop.Row} measures. Undefined while the shop is shut
	 * or shows no such row. Main thread only.
	 */
	RowPanel(slot: number, row: number): Nullable<Panel>
	/**
	 * The row of the card of slot `slot` that sells the item's recipe; -1 while the shop is shut,
	 * for no such card, and for a recipe that costs no gold (the card shows no row for it). Main
	 * thread only.
	 */
	RecipeRow(slot: number): number
	/**
	 * The panel of the card {@link CDarkCarnivalShop.Recipe} measures. Undefined while the shop is
	 * shut or shows no such recipe. Main thread only.
	 */
	RecipePanel(index: number): Nullable<Panel>
	/**
	 * The panel of the card {@link CDarkCarnivalShop.EnchantmentScroll} measures. Undefined while
	 * the shop is shut or shows no such scroll. Main thread only.
	 */
	EnchantmentScrollPanel(index: number): Nullable<Panel>
	/**
	 * The panel of the card {@link CDarkCarnivalShop.LimitedTimeOffer} measures. Undefined while
	 * the shop is shut or shows no such offer. Main thread only.
	 */
	LimitedTimeOfferPanel(index: number): Nullable<Panel>
	/** The panel of the card that sells a life. Undefined while the shop is shut. Main thread only. */
	get LifePanel(): Nullable<Panel>
	/**
	 * The panel of {@link CDarkCarnivalShop.Frame}, for a script's own panels to go over the
	 * shop. Undefined while the shop is shut. Main thread only.
	 */
	get FramePanel(): Nullable<Panel>
	/**
	 * The bar under the cards that holds the gold and the reroll button, as tall as their box: a
	 * script's own panels added to it sit beside them. Undefined while the shop is shut. Main
	 * thread only.
	 * @example
	 * const bar = GUIInfo.DarkCarnivalShop.BarPanel
	 * const note = bar?.FindChild("my_note") ?? bar?.CreateChild("Label", "my_note")
	 */
	get BarPanel(): Nullable<Panel>
	/**
	 * The line of the card `card` ({@link CDarkCarnivalShop.SlotPanel},
	 * {@link CDarkCarnivalShop.RowPanel} and the rest) that shows its price, the gold label and
	 * its coin in a row: a script's own panels added to it sit beside the price. For a whole
	 * item's card it is the line of the whole item's total. Undefined for a card that shows no
	 * price. Main thread only.
	 * @example
	 * const line = shop.PriceLine(card)
	 * const note = line?.FindChild("my_note") ?? line?.CreateChild("Label", "my_note")
	 */
	PriceLine(card: Panel): Nullable<Panel>
	/**
	 * Whether the card `card` hangs a tag over its top edge, as it does its discount tag: what a
	 * script adds to the card may reach past that edge too, clear of the card's text. False for a
	 * whole item's card and for the cards that show no such tag. Main thread only.
	 * @example
	 * const tag = shop.HangsTag(card) ? card.CreateChild("Panel", "my_tag") : undefined
	 * tag?.SetStyle("horizontal-align: left; vertical-align: top; margin-top: -8px;")
	 */
	HangsTag(card: Panel): boolean
	DebugDraw(): void
}
