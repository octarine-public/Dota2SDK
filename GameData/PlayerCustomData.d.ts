// AUTO-GENERATED - do not edit.
/**
 * What the SDK keeps about one player of the match: hero, team, gold, net worth, lane roles,
 * connection state. Most of it is read from the player resource and the team data entities on
 * each access; without `DataTeamPlayer`, net worth, last hits, denies and the buyback cooldown
 * are the SDK's own count. An entry is made when an entity first carries the player's ID, and
 * `PlayerCustomDataUpdated` fires when one is made or dropped, when its hero or team changes,
 * and for every entry when a team data entity is created or destroyed.
 */
declare class PlayerCustomData {
	/** The player's ID, the key the entry is kept under. */
	public readonly PlayerID: number
	/**
	 * Seconds, 480, that `BuyBackColdown` counts down from a `dota_buyback` game event while the
	 * player has no `DataTeamPlayer`.
	 */
	public static readonly MaxBuyBackCooldown = 480
	/** Every entry the SDK holds, in the order they were made. */
	public static readonly Array: PlayerCustomData[]
	/**
	 * The team data entities the SDK holds, which `DataTeamPlayer` reads. Added and removed as the
	 * entities are created and destroyed.
	 */
	public static readonly TeamData: TeamData[]
	/** The entry kept for `playerID`, or `undefined` when the SDK holds none. */
	public static get(playerID: number): Nullable<PlayerCustomData>
	/** Whether the SDK holds an entry for `playerID`. */
	public static has(playerID: number): boolean
	/**
	 * False once the entry is dropped, after the player's hero or the player resource is
	 * destroyed; `get` then no longer returns it.
	 * @readonly
	 */
	public IsValid: boolean
	/**
	 * The player's hero, not an illusion or clone; `undefined` until the SDK has seen it.
	 * @readonly
	 */
	public Hero: Nullable<Hero>
	/**
	 * Summed cost of the items the player owns on their units as the SDK last saw them, without
	 * illusions, clones and the TP scroll slot; 600 until a unit of the player first changes
	 * items. `NetWorth` falls back to it.
	 */
	public ItemsGold: number
	/**
	 * Whether `PlayerID` is the local player's. While there is no `LocalPlayer`, player 0's entry
	 * answers true.
	 */
	public get IsLocalPlayer(): boolean
	/** Whether `Team` is `Team.None`, `Team.Observer`, `Team.Neutral` or `Team.Shop`. */
	public get IsSpectator(): boolean
	/** Where the player's connection stands, from `PlayerData`; `Unknown` without it. */
	public get ConnectionState(): ConnectionState
	/** Whether the player has abandoned the match: `ConnectionState` is `Abandoned`. */
	public get IsAbandoned(): boolean
	/** Whether `ConnectionState` is `Disconnected`; false once it turns `Abandoned`. */
	public get IsDisconnected(): boolean
	/**
	 * Unit name of the hero `SelectedHeroID` names, from the game's unit data; `""` when no unit
	 * has that id. While `SelectedHeroID` is 0 it is the name of a unit with no hero id.
	 */
	public get HeroName(): Nullable<string>
	/** The player's 64-bit Steam ID from `PlayerData`; `undefined` without it. */
	public get SteamID(): Nullable<bigint>
	/** `LaneSelectionFlags` as a list: one `LaneSelection` per set flag, lowest first. */
	public get LaneSelections(): LaneSelection[]
	/**
	 * The player's draft preferred roles when any is set, otherwise their lane selection, both
	 * from `PlayerTeamData`; `LaneSelectionFlags.None` without it.
	 */
	public get LaneSelectionFlags(): LaneSelectionFlags
	/**
	 * Where the SDK expects the player's hero to respawn: one of their team's spawn points, picked
	 * by the team's deaths, its player count and the order of respawn times. `undefined` while
	 * `RespawnSeconds` is negative, when the team has no spawn point, and without `PlayerData` or
	 * `PlayerTeamData`.
	 */
	public get RespawnPosition(): Nullable<Vector3>
	/**
	 * The player's respawn seconds as `PlayerTeamData` holds them, a whole number; 0 without it.
	 * `RespawnPosition` is `undefined` while it is negative.
	 */
	public get RespawnSeconds(): number | -1
	/**
	 * The player's reliable gold from `DataTeamPlayer`. Without it, the last value written here,
	 * 0 until then; a write while `DataTeamPlayer` exists is dropped.
	 */
	public get ReliableGold(): number
	public set ReliableGold(value: number)
	/**
	 * The player's unreliable gold from `DataTeamPlayer`. Without it, the last value written here,
	 * 600 until then; a write while `DataTeamPlayer` exists is dropped.
	 */
	public get UnreliableGold(): number
	public set UnreliableGold(value: number)
	/**
	 * The player's denies from `DataTeamPlayer`. Without it, the SDK counts `entity_killed` game
	 * events itself: a unit of the player, or one the player owns as the Spirit Bear, killing a
	 * non-hero unit of the player's team.
	 */
	public get DenyCount(): number
	/** @ignore */
	public set DenyCount(value: number)
	/**
	 * The player's last hits from `DataTeamPlayer`. Without it, the SDK counts `entity_killed`
	 * game events itself: a unit of the player, or one the player owns as the Spirit Bear, killing
	 * a non-hero unit of another team, or an entity the SDK does not know while that unit is an
	 * enemy out of sight.
	 */
	public get LastHitCount(): number
	/** @ignore */
	public set LastHitCount(value: number)
	/**
	 * The player's entry in the player resource's player data (name, team, Steam ID, connection),
	 * looked up on each read; `undefined` before the player resource exists or while it has no
	 * entry for the player.
	 */
	public get PlayerData(): Nullable<PlayerData>
	/**
	 * The player's entry in the player resource's team data (selected hero, team slot, respawn,
	 * lane roles), looked up on each read; `undefined` before the player resource exists or while
	 * it has no entry for the player.
	 */
	public get PlayerTeamData(): Nullable<PlayerTeamData>
	/** The player's team from `PlayerData`; `Team.None` without it. */
	public get Team(): Team
	/**
	 * The player's color by `TeamSlot`: from `Color.PlayerColorDire` for a Dire player, from
	 * `Color.PlayerColorRadiant` for any other team, red past the fifth slot.
	 */
	public get Color(): Color
	/** The player's name from `PlayerData`; `undefined` without it. */
	public get PlayerName(): Nullable<string>
	/** The player's slot in their team, which `Color` is picked by; 0 without `PlayerTeamData`. */
	public get TeamSlot(): number
	/**
	 * Entity handle of the player's selected hero, as `EntityManager.EntityByIndex` takes it; 0
	 * without `PlayerTeamData`.
	 */
	public get SelectedHeroIndex(): number
	/**
	 * Hero ID of the player's selected hero, the id `UnitData.HeroID` holds; 0 without
	 * `PlayerTeamData`.
	 */
	public get SelectedHeroID(): number
	/**
	 * The player's row in the team data entities (gold, net worth, last hits, buyback), at
	 * `TeamSlot`: from the entity of `Team` when the SDK holds several, from the only one when the
	 * player is on `GameState.LocalTeam`; `undefined` otherwise.
	 */
	public get DataTeamPlayer(): Nullable<DataTeamPlayer>
	/** Whether `SelectedHeroID` is 0: no hero selected yet, or no `PlayerTeamData`. */
	public get IsPreparedSelectionHero(): boolean
	/**
	 * The player's event entries from `PlayerTeamData`, each with its `EventID` and the points,
	 * wager streak and salutes it carries; empty without it.
	 */
	public get EventsData(): PlayerEventData[]
	/** Salutes the player has available, from their `EventsData` entry for event 19, else 0. */
	public get AvailableSalutes(): number
	/**
	 * The player's net worth from `DataTeamPlayer`. Without it, `ItemsGold` rounded down: the cost
	 * of the items the SDK has seen the player own.
	 */
	public get NetWorth(): number
	/**
	 * Gold a buyback costs the player by the SDK's formula, `200 + NetWorth / 13` rounded down;
	 * `Number.MAX_SAFE_INTEGER` without `DataTeamPlayer`.
	 */
	public get BuyBackCost(): number
	/**
	 * Gold the player would lose on death by the SDK's formula: `NetWorth / 40`, at most
	 * `UnreliableGold`, rounded.
	 */
	public get GoldLossOnDeath(): number
	/** When the player last sent a salute, as the game sends it; 0 without `PlayerTeamData`. */
	public get TimeOfLastSaluteSent(): number
	/**
	 * Whether `ReliableGold` and `UnreliableGold` together cover `BuyBackCost`; false without
	 * `DataTeamPlayer`, where the cost is `Number.MAX_SAFE_INTEGER`.
	 */
	public get HasGoldForBuyBack(): boolean
	/**
	 * Seconds left on the player's buyback cooldown, never below 0. Without `DataTeamPlayer`, the
	 * SDK counts `MaxBuyBackCooldown` down from the last `dota_buyback` game event for the player.
	 */
	public get BuyBackColdown(): number
	/** Whether the player randomed their hero, from `PlayerTeamData`; false without it. */
	public get HasRandomed(): boolean
	/**
	 * Whether the player's `Team` differs from the team of `ent`, or from `GameState.LocalTeam`
	 * when `ent` is left out.
	 */
	public IsEnemy(ent?: Entity): boolean
	/**
	 * Distance in the XY plane from the player's `Hero` to `target`, center to center;
	 * `Number.MAX_SAFE_INTEGER` while `Hero` is `undefined`.
	 */
	public Distance2D(target: Entity): number
}
