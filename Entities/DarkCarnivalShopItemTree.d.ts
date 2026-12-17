// AUTO-GENERATED - do not edit.
/**
 * One slot of a player's Dark Carnival shop (`DarkCarnivalPlayerData.ShopItems`): an item and the
 * components it is built from, each sold on its own. It is what the server sent when the list was
 * read.
 */
declare class DarkCarnivalShopItemTree {
	/** The slot's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/** The item's ability ID; -1 for none. */
	public readonly ItemID: number
	/** The ability ID of the item's recipe; -1 for none. */
	public readonly RecipeID: number
	/** Whether the player bought the item. */
	public readonly IsBought: boolean
	/**
	 * The components the item is built from, without those the player already has. Once all are
	 * bought the item is built and the slot gets a new one; an item whose recipe costs gold waits
	 * for its recipe in `DarkCarnivalPlayerData.Recipes` first.
	 */
	public readonly Components: readonly DarkCarnivalShopItem[]
	/**
	 * Every component the item's recipe takes, in the recipe's order: {@link Components} and the
	 * ones the player had when the slot rolled. The shop's card shows a row for each, in this
	 * order; of a recipe with several ways it is the first that takes every one of
	 * {@link Components}, and the card may show another (`CDarkCarnivalShop.RecipeRow` finds the
	 * recipe's row whichever it shows). Empty for an item no recipe builds.
	 */
	public readonly RecipeComponents: readonly string[]
	/**
	 * Where component `component` of {@link Components} stands in {@link RecipeComponents}; -1
	 * when there is no such component.
	 */
	public RecipeComponentIndex(component: number): number
	/** The item's name: `item_blink`; `undefined` while {@link ItemID} names none. */
	public get ItemName(): Nullable<string>
}
