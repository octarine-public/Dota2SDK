// AUTO-GENERATED - do not edit.
/**
 * A shop (`CDOTA_BaseNPC_Shop`). Sets `IsShop` and tells which shop it is ({@link ShopType});
 * `IsVisibleForEnemies` is always false for it.
 */
declare class Shop extends Building {
	public readonly Index: number
	/**
	 * Which shop this is, such as the home, side or secret shop; `DOTA_SHOP_NONE` until the server
	 * sends it.
	 */
	public readonly ShopType: DOTA_SHOP_TYPE
	public IsVisibleForEnemies(_seconds: number): boolean
}
