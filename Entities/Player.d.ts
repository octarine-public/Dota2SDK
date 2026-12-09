// AUTO-GENERATED - do not edit.
/**
 * A player in the match, a spectator included ({@link IsSpectator}), with the hero and the pawn
 * the server gives them. `LocalPlayer` is the one on this client.
 */
declare class Player extends Entity {
	/** The player's connection state; `PlayerNeverConnected` until the server sends it. */
	public readonly Connected: PlayerConnectedState
	/**
	 * Number of the last of the player's orders the server has taken; -1 until it sends one. The
	 * SDK counts its own orders up to that number as taken and numbers its next ones past it.
	 */
	public readonly ServerOrderSequenceNumber: number
	/** Whether noclip is on for the player. */
	public readonly NoClipEnabled: boolean
	/**
	 * The hero the server assigns the player, once its entity is on this client; `undefined`
	 * before that and after it is destroyed.
	 */
	public Hero: Nullable<Hero>
	/**
	 * The player's pawn, once its entity is on this client; `undefined` before that and after it
	 * is destroyed.
	 */
	public Pawn: Nullable<PlayerPawn>
	/**
	 * Always empty: nothing fills it.
	 * @deprecated Use {@link ItemSlots}.
	 */
	public QuickBuyItems: number[]
	/** Whether the player's team is `Team.Observer`, `Team.Neutral`, `Team.None` or `Team.Shop`. */
	public get IsSpectator(): boolean
	/**
	 * The player's quick-buy slots from their row of the team data
	 * (`PlayerCustomData.DataTeamPlayer`), a new array on every read; empty without that row.
	 */
	public get ItemSlots(): QuickBuySlot[]
	/** The player's 64-bit Steam ID from the player resource; `undefined` while it has none. */
	public get SteamID(): Nullable<bigint>
	/** The player's name from the player resource; `undefined` while it has none. */
	public get PlayerName(): Nullable<string>
	/** Whether this is `LocalPlayer`. */
	public get IsLocalPlayer(): boolean
	/**
	 * The player's ID: {@link Player.Hero}'s while it is known, else the one the server sends for
	 * the player; -1 until it does.
	 */
	public get PlayerID(): number
	/**
	 * The SDK's entry for {@link PlayerID} (`PlayerCustomData.get`); `undefined` while it holds
	 * none, as for ID -1.
	 */
	public get PlayerCustomData(): Nullable<PlayerCustomData>
	/** The player's slot in their team, from the player resource; 0 while it is not known. */
	public get TeamSlot(): number
	/**
	 * The player's colour by team and {@link TeamSlot} (`PlayerCustomData.Color`); red while the
	 * SDK holds no entry for the player.
	 */
	public get PlayerColor(): Color
	/**
	 * Unit name of the player's hero, such as `npc_dota_hero_axe`: {@link Player.Hero}'s while it
	 * is known, else that of the hero the player selected. With no hero selected, the name of the
	 * first unit in the game's data that has no hero ID.
	 */
	public get HeroName(): Nullable<string>
	/**
	 * Where the SDK expects the player's hero to respawn (`CPlayerResource.RespawnPositions`);
	 * `undefined` while it expects none or there is no player resource.
	 */
	public get RespawnPosition(): Nullable<Vector3>
	/** Whether `item` is `ITEM_NOT_SHAREABLE` and its `PlayerOwnerID` is not {@link PlayerID}. */
	public CannotUseItem(item: Item): boolean
	/**
	 * Orders a buyback (`DOTA_UNIT_ORDER_BUYBACK`). It goes out as the local player's order,
	 * whichever player it is called on.
	 */
	public Buyback(queue?: boolean, showEffects?: boolean): void
	/**
	 * Orders the glyph (`DOTA_UNIT_ORDER_GLYPH`). It goes out as the local player's order,
	 * whichever player it is called on.
	 */
	public Glyph(queue?: boolean, showEffects?: boolean): void
	/**
	 * Orders river paint at `position` (`DOTA_UNIT_ORDER_CAST_RIVER_PAINT`). It goes out as the
	 * local player's order, whichever player it is called on.
	 */
	public CastRiverPaint(position: Vector3, queue?: boolean, showEffects?: boolean): void
	/**
	 * Sends the pre-game item assignment order (`DOTA_UNIT_ORDER_PREGAME_ADJUST_ITEM_ASSIGNMENT`)
	 * with `itemID` as its target. It goes out as the local player's order, whichever player it
	 * is called on.
	 */
	public PreGameAdjustItemAssigment(itemID: number, queue?: boolean, showEffects?: boolean): void
	/**
	 * Orders a scan at `position` (`DOTA_UNIT_ORDER_RADAR`). It goes out as the local player's
	 * order, whichever player it is called on.
	 */
	public Scan(position: Vector3, queue?: boolean, showEffects?: boolean): void
	/**
	 * Picks the hero named `heroName` (`npc_dota_hero_lina`) in the pick screen, as its pick
	 * button does; `PlayerCustomData.SelectedHeroID` shows the hero once the server took it. It
	 * goes out as the local player's, whichever player it is called on.
	 */
	public SelectHero(heroName: string): void
	/**
	 * Says the player is ready to leave the strategy time, as the pick screen's ready button
	 * does. It goes out as the local player's, whichever player it is called on.
	 */
	public SkipIntoGame(): void
}
