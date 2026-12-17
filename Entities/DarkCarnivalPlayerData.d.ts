// AUTO-GENERATED - do not edit.
/**
 * One Dark Carnival player's state in the match (`DOTADarkCarnivalGameMode.GetPlayerData`): the
 * shop's offers, lives, tickets and readiness. It is what the server sent when it was read; the
 * game mode gives a new one after each change.
 */
declare class DarkCarnivalPlayerData {
	/** The player's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/** The slots of the player's shop; {@link IsShopItemLocked} tells the pinned ones. */
	public readonly ShopItems: readonly DarkCarnivalShopItemTree[]
	/** The enchantment scrolls the shop offers. */
	public readonly EnchantmentScrollOffers: readonly DarkCarnivalShopItem[]
	/** The limited time offers of the shop. */
	public readonly LimitedTimeOffers: readonly DarkCarnivalShopItem[]
	/**
	 * The recipes of slots whose components the player bought, which build the item from the
	 * inventory.
	 */
	public readonly Recipes: readonly DarkCarnivalShopItem[]
	/** The relics the player holds. */
	public readonly Relics: readonly DarkCarnivalRelic[]
	/** The ability IDs of the items the shop can roll for the player. */
	public readonly ItemPool: readonly number[]
	/** How many times the player can still respawn. */
	public readonly RespawnsLeft: number
	/** Gold a reroll of the shop costs. */
	public readonly RerollCost: number
	/** Rerolls of the shop the player still has for free. */
	public readonly FreeRerollsRemaining: number
	/** Whether the player bought a tome this round. */
	public readonly IsTomePurchasedThisRound: boolean
	/** Whether the player bought a life this round. */
	public readonly IsLifePurchasedThisRound: boolean
	/** Tomes the player bought. */
	public readonly TomesPurchased: number
	/** Lives the player bought. */
	public readonly LivesPurchased: number
	/** Rerolls of the shop the player bought. */
	public readonly RerollsPurchased: number
	/** The ability ID of the souvenir the player picked; -1 for none. */
	public readonly SelectedSouvenir: number
	/** The player's carnival tickets. */
	public readonly CarnivalTickets: number
	/**
	 * The gold the game took to buy the player a life on reviving with none left, the sum its notice
	 * shows; 0 when it took none.
	 */
	public readonly AutoReviveGoldCharged: number
	/** Whether the player is ready to go on to the next room. */
	public readonly IsReadyToAdvance: boolean
	/**
	 * Whether the player is ready on the screen before the run: pressed Ready
	 * (`Player.SkipIntoGame`) or let the screen's time run out.
	 */
	public readonly IsReadyForStrategyTime: boolean
	/** Whether the player bought the Aghanim's Shard. */
	public readonly IsShardPurchased: boolean
	/** Whether the player bought the Aghanim's Scepter. */
	public readonly IsScepterPurchased: boolean
	/** Whether the player's shop is open. */
	public readonly IsShopOpen: boolean
	/** The handle of the event NPC the player talks to; talking to the shopkeeper does not set it. */
	public readonly ActiveEventNPCHandle: number
	/**
	 * The handles of the items the player bought since the last round started, sold ones included;
	 * they sell back for what they cost (`m_vecItemsInSellback`) until the next round starts.
	 */
	public readonly ItemsInSellback: readonly number[]
	/** Whether the player pinned slot `index` of {@link ShopItems}. */
	public IsShopItemLocked(index: number): boolean
	/** The event NPC {@link ActiveEventNPCHandle} names; `undefined` while it names none. */
	public get ActiveEventNPC(): Nullable<DarkCarnivalEventNPC>
}
