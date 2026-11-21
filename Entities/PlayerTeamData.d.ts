// AUTO-GENERATED - do not edit.
/**
 * One player's entry in the player resource's team data, `PlayerResource.PlayerTeamData` by
 * player ID: selected hero, kills, deaths, respawn time, team slot and lane roles.
 * `PlayerCustomData.PlayerTeamData` finds a player's entry. A getter answers 0, `0n`, `false` or
 * `[]` for a field the server has not sent, unless its own comment says otherwise.
 */
declare class PlayerTeamData {
	/** The entry's networked fields as the server sent them, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/** One entry per event the server sends data of for the player; empty when it sends none. */
	public PlayerEventsData: PlayerEventData[]
	/** Hero ID of the player's selected hero, the id `UnitData.HeroID` holds. */
	public get SelectedHeroID(): number
	/** Facet key of the player's selected hero, the key `Hero.HeroFacetKey` holds as a number. */
	public get SelectedHeroVariant(): bigint
	/** Kills credited to the player. */
	public get Kills(): number
	/** Assists credited to the player. */
	public get Assists(): number
	/** Times the player has died. */
	public get Deaths(): number
	/** The player's current streak. */
	public get Streak(): number
	/** A level the server sends for the player. */
	public get Level(): number
	/**
	 * The player's respawn time in whole seconds.
	 * `CPlayerResource.RespawnPositions` holds no position for the player while it is negative.
	 */
	public get RespawnSeconds(): number
	/** When the player last bought back, as the time the server sends. */
	public get LastBuybackTime(): number
	/** Entity handle of the player's selected hero, as `EntityManager.EntityByIndex` takes it. */
	public get SelectedHeroIndex(): number
	/** Whether the server marks the player as away from keyboard. */
	public get IsAFK(): boolean
	/** Hero IDs the server suggests to the player, the ids `UnitData.HeroID` holds. */
	public get SuggestedHeroes(): number[]
	/** Flags the server sends with {@link SuggestedHeroes}. */
	public get BanSuggestedHeroes(): boolean[]
	/** Whether the player is banned from voice chat. */
	public get VoiceChatBanned(): boolean
	/** The player's compendium level. */
	public get CompendiumLevel(): number
	/** Whether the player may still repick their hero. */
	public get CanRepick(): boolean
	/** Whether the server lets the player earn rewards. */
	public get CanEarnRewards(): boolean
	/** Whether the player picked their hero at random. */
	public get HasRandomed(): boolean
	/** Hero ID the server sends as the player's random hero, the id `UnitData.HeroID` holds. */
	public get RandomedHeroID(): number
	/** Whether the player's battle bonus is active. */
	public get BattleBonusActive(): boolean
	/** The player's battle bonus rate. */
	public get BattleBonusRate(): number
	/** A custom buyback cost the server sends for the player. */
	public get CustomBuybackCost(): number
	/** Whether the player has made a victory prediction. */
	public get HasPredictedVictory(): boolean
	/** The player's unit-sharing mask. */
	public get UnitShareMasks(): number
	/** The player's slot in their team; the SDK finds their row of `TeamData.DataTeam` at it. */
	public get TeamSlot(): number
	/** The player's Battle Cup win streak. */
	public get BattleCupWinStreak(): number
	/** The date of the player's Battle Cup win, as the 64-bit number the server sends. */
	public get BattleCupWinDate(): bigint
	/** The player's Battle Cup skill level. */
	public get BattleCupSkillLevel(): number
	/** ID of the player's Battle Cup team. */
	public get BattleCupTeamID(): number
	/** ID of the player's Battle Cup tournament. */
	public get BattleCupTournamentID(): number
	/** The player's Battle Cup division, as a number. */
	public get BattleCupDivision(): number
	/** The player's team fight participation, as the number the server sends. */
	public get TeamFightParticipation(): number
	/** A number the server sends about the player drawing first blood. */
	public get FirstBloodClaimed(): number
	/** A number the server sends about the player giving up first blood. */
	public get FirstBloodGiven(): number
	/** The player's place in the hero pick order. */
	public get PickOrder(): number
	/** When the player last sent a salute, as the time the server sends. */
	public get TimeOfLastSaluteSent(): number
	/** Badge experience of the player's selected hero. */
	public get SelectedHeroBadgeXP(): number
	/**
	 * The lanes and roles the player selected. `PlayerCustomData.LaneSelectionFlags` falls back to
	 * them while {@link PlayerDraftPreferredRoles} is `None`.
	 */
	public get LaneSelectionFlags(): LaneSelectionFlags
	/**
	 * The roles the player prefers in the draft. `PlayerCustomData.LaneSelectionFlags` takes them
	 * over this entry's `LaneSelectionFlags` when any is set.
	 */
	public get PlayerDraftPreferredRoles(): LaneSelectionFlags
	/** The team the player prefers in the draft, as a number. */
	public get PlayerDraftPreferredTeam(): number
}
