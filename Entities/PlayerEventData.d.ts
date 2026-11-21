// AUTO-GENERATED - do not edit.
/**
 * A player's data in one event, an entry of `PlayerTeamData.PlayerEventsData`: points, wagers,
 * salutes and the like as the server sends them. A getter answers 0, or `[]` for a list, for a
 * field the server has not sent.
 */
declare class PlayerEventData {
	/** The entry's networked fields as the server sent them, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/** The id of the event this entry is for. */
	public get EventID(): number
	/** The player's points in the event. */
	public get EventPoints(): number
	/** The player's premium points in the event. */
	public get EventPremiumPoints(): number
	/** A mask of the player's event effects, as the server sends it. */
	public get EventEffectsMask(): number
	/** The event rank number the server sends for the player. */
	public get EventRanks(): number
	/**
	 * Whether the player owns the event: the server's `true` or `false` despite the `number`
	 * type, 0 while it has sent none.
	 */
	public get IsEventOwned(): number
	/** The number the server sends for the player's favorite team. */
	public get FavoriteTeam(): number
	/** The quality number the server sends with {@link FavoriteTeam}. */
	public get FavoriteTeamQuality(): number
	/** How many salutes the player has available, as the server sends it. */
	public get AvailableSalutes(): number
	/** An index the server sends for the player's salute amount. */
	public get SaluteAmountIndex(): number
	/** The player's wager streak in the event. */
	public get EventWagerStreak(): number
	/** The level of the player's event teleport effect. */
	public get EventTeleportFXLevel(): number
	/** The reason numbers the server sends for the player's candy points. */
	public get CandyPointsReason(): number[]
	/** A salute amount number the server sends for the player. */
	public get SaluteAmounts(): number
	/** What the player has left of the event's periodic arcana resource. */
	public get EventArcanaPeriodicResourceRemaining(): number
	/** The maximum of the player's periodic arcana resource in the event. */
	public get EventArcanaPeriodicResourceMax(): number
	/** The wager tokens the player has left in the event. */
	public get EventWagerTokensRemaining(): number
	/** The maximum of the player's wager tokens in the event. */
	public get EventWagerTokensMax(): number
	/** The event bounties the player has left. */
	public get EventBountiesRemaining(): number
	/** The rank wagers the player has available. */
	public get RankWagersAvailable(): number
	/** The maximum of the player's rank wagers. */
	public get RankWagersMax(): number
	/** The event point adjustments the player has left. */
	public get EventPointAdjustmentsRemaining(): number
}
