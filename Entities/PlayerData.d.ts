// AUTO-GENERATED - do not edit.
/**
 * One player's entry in the player resource, `PlayerResource.PlayerData` by player ID: name,
 * team, Steam ID, connection and the profile data the server sends. A getter answers 0, `0n`,
 * `false`, `""` or `[]` for a field the server has not sent, unless its own comment says otherwise.
 */
declare class PlayerData {
	/** The entry's networked fields as the server sent them, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/** Whether the server marks the entry valid. */
	public get IsValid(): boolean
	/** The player's name. */
	public get Name(): string
	/** Whether the server marks the player as a bot. */
	public get IsBot(): boolean
	/** The player's team; `Team.Invalid` while the server has sent none. */
	public get Team(): Team
	/** The player's slot on the server (`CPlayerSlot`). */
	public get Slot(): number
	/** Whether the server marks the player as fully joined. */
	public get FullyJoinedServer(): boolean
	/** Whether the server marks the player as a fake client. */
	public get IsFakeClient(): boolean
	/** Whether the server marks the player as a broadcaster. */
	public get IsBroadcaster(): boolean
	/** The number of the player's broadcaster channel. */
	public get BroadcasterChannel(): number
	/** The player's slot in {@link BroadcasterChannel}. */
	public get BroadcasterChannelSlot(): number
	/** Whether the player is the cameraman of {@link BroadcasterChannel}. */
	public get IsBroadcasterChannelCameraman(): boolean
	/**
	 * Where the player's connection stands; `ConnectionState.Unknown` while the server has sent
	 * none.
	 */
	public get ConnectionState(): ConnectionState
	/** The player's 64-bit Steam ID. */
	public get SteamID(): bigint
	/** The team the player coaches; `Team.Invalid` for none, or while the server has sent none. */
	public get CoachTeam(): Team
	/** The player's coach rating as the server sends it. */
	public get CoachRating(): number
	/**
	 * The team the player watches as a live spectator; `Team.Invalid` for none, or while the
	 * server has sent none.
	 */
	public get LiveSpectatorTeam(): Team
	/** Whether the player has a Dota Plus subscription. */
	public get IsPlusSubscriber(): boolean
	/** Whether the player was MVP of their previous game. */
	public get WasMVPLastGame(): boolean
	/** Type numbers of the player's accolades, as the server sends them. */
	public get AccoladeType(): number[]
	/** The data of the player's accolades, as the server sends it. */
	public get AccoladeData(): bigint[]
	/** The player's rank tier number, as the server sends it. */
	public get RankTier(): number
	/** The number of the player's title, as the server sends it. */
	public get Title(): number
	/** The player's favorite team, packed into one number by the server. */
	public get FavTeamPacked(): bigint
	/** One flag per neutral item tier, as the server sends them. */
	public get HasNeutralTier(): boolean[]
	/** One flag per neutral item tier: whether the player has redeemed it, as the server says. */
	public get HasRedeemedNeutralTier(): boolean[]
	/** The player's Cavern Crawl map variant, as the server sends it. */
	public get CavernCrawlMapVariant(): bigint
	/** The index the server sends for the hero the player watches as a live spectator. */
	public get LiveSpectatorSpectatedHeroIndex(): number
	/** The player's place on the leaderboard, as the server sends it. */
	public get LeaderboardRank(): number
	/** The number of the player's MMR boost type, as the server sends it. */
	public get EMmrBoostType(): number
}
