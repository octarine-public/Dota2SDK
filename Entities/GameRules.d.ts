// AUTO-GENERATED - do not edit.
/**
 * The match's rules entity: game state, clocks, pause, draft, the day and night cycle, shop
 * stock. The SDK keeps the one in play as `GameRules`, `undefined` while there is none.
 */
declare class CGameRules extends Entity {
	public readonly Index: number
	/**
	 * Game time in seconds: `GameState.RawGameTime`, copied here on each server tick and when this
	 * entity is created.
	 */
	public RawGameTime: number
	/** The match's id; `0n` until the server sends it. */
	public readonly MatchID: bigint
	/** The lobby's game name; empty until the server sends one. */
	public readonly LobbyGameName: string
	/** The lobby's league id; 0 until the server sends one. */
	public readonly LobbyLeagueID: number
	/**
	 * Whether the match is a lobby game: it has a {@link LobbyGameName}, or a
	 * {@link LobbyLeagueID} other than 0.
	 */
	public get IsLobbyGame(): boolean
	/**
	 * Where day begins in the day and night cycle, as a fraction of the cycle from 0 to 1: the
	 * scale of {@link NetTimeOfDayNormilize}.
	 */
	public readonly DayTimeStart: number
	/** Where night begins in the day and night cycle, on the scale of {@link DayTimeStart}. */
	public readonly NightTimeStart: number
	/**
	 * The point of the day and night cycle as the server sends it, which the SDK reads on a scale
	 * of 0 to 65535 ({@link NetTimeOfDayNormilize}).
	 */
	public readonly NetTimeOfDay: number
	/**
	 * Whether the game is paused. `GameState.RawGameTime` stands still while it is, at the tick
	 * {@link PauseStartTick} less {@link TotalPausedTicks}.
	 */
	public readonly IsPaused = false
	/** An integer the server keeps for the rune cycle. */
	public readonly RuneCycle: number
	/** Server ticks the game has spent paused, which `GameState.RawGameTime` leaves out. */
	public readonly TotalPausedTicks: number
	/** The server tick the current pause began at; the SDK reads it only while {@link IsPaused}. */
	public readonly PauseStartTick: number
	/** How many players the server expects in the match. */
	public readonly ExpectedPlayers: number
	/** The match's game mode; `DOTA_GAMEMODE_NONE` until the server sends it. */
	public readonly GameMode: DOTAGameMode
	/**
	 * The difficulty the lobby set for a custom game or an event, such as a Dark Carnival run's
	 * ascension level; 0 until the server sends it.
	 */
	public readonly CustomGameDifficulty: number
	/**
	 * Game time in seconds the match clock counts from, together with {@link GameLoadTime}:
	 * outside pre-game {@link GameTime} is `RawGameTime` less the two.
	 */
	public readonly GameStartTime: number
	/** Seconds {@link GameTime} takes off along with {@link GameStartTime} outside pre-game. */
	public readonly GameLoadTime: number
	/**
	 * Game time in seconds the current game state is due to end at. Through pre-game it is when
	 * the game begins: {@link GameTime} counts up to 0 at it.
	 */
	public readonly StateTransitionTime: number
	/** When the current {@link HeroPickState} is due to end, as the server sends it. */
	public readonly HeroPickStateTransitionTime: number
	/**
	 * The players the server lets pick or ban a hero now, the bit of a player's id set for each;
	 * `0n` until it sends one, and while it hands out no turns. In the draft of All Pick a player
	 * holds its bit while it has no hero and its team has a pick left in the phase.
	 */
	public readonly PlayerIDsInControl: bigint
	/**
	 * Game time in seconds (`RawGameTime`) Radiant's next glyph charge comes back;
	 * {@link GlyphCooldownRadiant} is the seconds left.
	 */
	public readonly GlyphCooldownRadiantTime: number
	/**
	 * Game time in seconds (`RawGameTime`) Dire's next glyph charge comes back;
	 * {@link GlyphCooldownDire} is the seconds left.
	 */
	public readonly GlyphCooldownDireTime: number
	/** How many glyph charges Radiant holds; each use takes one. */
	public readonly GlyphChargesRadiant: number
	/** How many glyph charges Dire holds; each use takes one. */
	public readonly GlyphChargesDire: number
	/** Game time in seconds (`RawGameTime`) Radiant's last glyph stops protecting its buildings. */
	public readonly GlyphActiveEndTimeRadiant: number
	/** Game time in seconds (`RawGameTime`) Dire's last glyph stops protecting its buildings. */
	public readonly GlyphActiveEndTimeDire: number
	/**
	 * Game time in seconds (`RawGameTime`) each team may use its glyph again after a use, by team
	 * number; {@link GetGlyphUseCooldown} is the seconds left.
	 */
	public readonly GlyphUseCooldownTimes: number[]
	/**
	 * Game time in seconds (`RawGameTime`) each team may blow a Greater Horn of Battle again, by
	 * team number; {@link GetGreaterHornCooldown} is the seconds left.
	 */
	public readonly GreaterHornCooldownTimes: number[]
	/**
	 * Game time in seconds (`RawGameTime`) Radiant's Scan comes off cooldown;
	 * {@link ScanCooldownRadiant} is the seconds left.
	 */
	public readonly ScanCooldownRadiantTime: number
	/**
	 * Game time in seconds (`RawGameTime`) Dire's Scan comes off cooldown;
	 * {@link ScanCooldownDire} is the seconds left.
	 */
	public readonly ScanCooldownDireTime: number
	/** How many Scan charges Radiant holds. */
	public readonly ScanChargesRadiant: number
	/** How many Scan charges Dire holds. */
	public readonly ScanChargesDire: number
	/**
	 * Whether a night of Night Stalker's holds, apart from the regular cycle; {@link IsNight}
	 * counts it.
	 */
	public readonly IsNightstalkerNight: boolean
	/**
	 * Whether a temporary night holds, apart from the regular cycle; {@link IsNight} counts it
	 * unless {@link IsTemporaryDay} is set.
	 */
	public readonly IsTemporaryNight: boolean
	/**
	 * Whether a temporary day holds; while it does, {@link IsNight} is false whatever else says
	 * night.
	 */
	public readonly IsTemporaryDay: boolean
	/**
	 * The phase of All Draft hero selection as the server numbers it. In All Pick and All Draft,
	 * {@link IsBanPhase} takes 0 for the ban phase.
	 */
	public readonly AllDraftPhase: number
	/** How many players the server counts as loaded, out of {@link ExpectedPlayers}. */
	public readonly LoadedPlayers: number
	/** In a player draft, the team whose turn it is; `Team.None` until the server sends one. */
	public readonly PlayerDraftActiveTeam: Team
	/** Whether Radiant picks first in All Draft, as the server sends it. */
	public readonly AllDraftRadiantFirst: boolean
	/** The pick order of a player draft as the server sends it, one byte an entry. */
	public readonly PlayerDraftPickOrder: number[]
	/** The Tormentor's spawner, top or bottom; `MinibossSpawner.Position` follows it. */
	public readonly TormentorLocation: ETormentorLocation
	/** Whether the Tormentor has yet to spawn, is alive, or is respawning. */
	public readonly TormentorSpawnPhase: ETormentorSpawnPhase
	/** When the current {@link TormentorSpawnPhase} began, as the server sends it. */
	public readonly TormentorPhaseStartTime: number
	/** When the current {@link TormentorSpawnPhase} ends, as the server sends it. */
	public readonly TormentorPhaseEndTime: number
	/**
	 * The match's state; `DOTA_GAMERULES_STATE_INIT` until the server sends one. Each change fires
	 * `GameStateChanged`.
	 */
	public GameState: DOTAGameState
	/**
	 * The step of hero selection, such as a Captains Mode ban; `DOTA_HEROPICK_STATE_NONE` until the
	 * server sends one.
	 */
	public HeroPickState: DOTAHeroPickState
	/**
	 * The shop's stock as the server sends it, one `StockInfo` an entry: the item, its team, the
	 * count in stock and the restock timing. Each update replaces the array and its entries; an
	 * entry that is new or changed fires `StockInfoChanged`.
	 */
	public StockInfo: StockInfo[]
	/** Hero ids the server lists as banned in this match, the ids `UnitData.HeroID` holds. */
	public BannedHeroesIDs: number[]
	/**
	 * The boxes of the map's neutral camps (`NeutralSpawnBox`), as the server sends them. Each
	 * update builds the array and its boxes anew.
	 */
	public NeutralSpawnBoxes: NeutralSpawnBox[]
	/**
	 * The neutral artifacts each tier offers this match, from tier 1 at index 0: ability IDs, which
	 * `AbilityData.GetAbilityNameByID` names. The server fixes them as the match begins.
	 * @example
	 * const tier2 = (GameRules?.ArtifactPools[1] ?? []).map(id => AbilityData.GetAbilityNameByID(id))
	 */
	public ArtifactPools: number[][]
	/**
	 * {@link NetTimeOfDay} as a fraction of the day and night cycle: 0 to 65535 mapped onto 0 to 1,
	 * clamped.
	 */
	public get NetTimeOfDayNormilize(): number
	/**
	 * The match clock in seconds while the game is in progress: `RawGameTime` less
	 * {@link GameStartTime} and {@link GameLoadTime}, as in every state but pre-game. Through
	 * pre-game it is `RawGameTime` less {@link StateTransitionTime}, counting up to 0 as the game
	 * begins.
	 */
	public get GameTime(): number
	/**
	 * Seconds until Radiant's next glyph charge comes back; 0 while it holds every charge. The
	 * glyph can be used while {@link GlyphChargesRadiant} is above 0 (`CanUseGlyph`).
	 */
	public get GlyphCooldownRadiant(): number
	/**
	 * Seconds until Dire's next glyph charge comes back; 0 while it holds every charge. The glyph
	 * can be used while {@link GlyphChargesDire} is above 0 (`CanUseGlyph`).
	 */
	public get GlyphCooldownDire(): number
	/** Seconds until Radiant's Scan comes off cooldown; 0 when it is off. */
	public get ScanCooldownRadiant(): number
	/** Seconds until Dire's Scan comes off cooldown; 0 when it is off. */
	public get ScanCooldownDire(): number
	/**
	 * Whether the match is under way: the game in progress, or pre-game while connected to a
	 * server (`GameState.IsConnected`).
	 */
	public get IsInGame(): boolean
	/**
	 * Whether the regular day and night cycle is at night: {@link NetTimeOfDayNormilize} past
	 * {@link NightTimeStart} and up to {@link DayTimeStart}. Night Stalker's and temporary nights
	 * and days do not count; {@link IsNight} adds them.
	 */
	public get IsNightGameTime(): boolean
	/** The opposite of {@link IsNightGameTime}: day by the regular cycle alone. */
	public get IsDayGameTime(): boolean
	/**
	 * Whether it is night: by the regular cycle ({@link IsNightGameTime}), Night Stalker's night or
	 * a temporary night, unless a temporary day holds ({@link IsTemporaryDay}). Each flip fires
	 * `DayNightChanged`.
	 */
	public get IsNight(): boolean
	/**
	 * Whether hero selection is in its ban phase. Known for All Draft ({@link AllDraftPhase} 0), for
	 * All Pick while it runs that draft (`DOTA_HEROPICK_STATE_ALL_DRAFT_SELECT`; a lobby's All Pick
	 * selects with no bans) and for Turbo (`TurboHeroPickRules.Phase`); false in any other mode and
	 * outside `DOTA_GAMERULES_STATE_HERO_SELECTION`.
	 */
	public get IsBanPhase(): boolean
	/** How many glyph charges `team` holds; 0 for a team other than Radiant or Dire. */
	public GetGlyphCharges(team: Team): number
	/** Seconds until `team` may blow a Greater Horn of Battle again; 0 when it may. */
	public GetGreaterHornCooldown(team: Team): number
	/** Seconds until `team` may use its glyph again after its last use; 0 when it may. */
	public GetGlyphUseCooldown(team: Team): number
	/**
	 * Whether `team` can use its glyph now: it holds a charge and the pause after its last use is
	 * over.
	 * @example
	 * const enemyCanGlyph = GameRules?.CanUseGlyph(enemyTeam) ?? false
	 */
	public CanUseGlyph(team: Team): boolean
	/**
	 * How far the regular cycle is through its current night (`isNight` true) or day, from 0 at
	 * its start to 1 at its end; 0 while the cycle is in the other ({@link IsNightGameTime}).
	 * `isNight` defaults to {@link IsNight}, so a night or day the cycle does not make answers 0.
	 */
	public GetPhaseProgress(isNight?: boolean): number
}
