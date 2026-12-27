// AUTO-GENERATED - do not edit.
/**
 * The account's matchmaking as the Game Coordinator keeps it: the party's search, the found match
 * and its lobby, with the requests that start and stop a search, accept a match and leave a lobby.
 * A search carries what the client's own carries: its version from `steam.inf`, the regions,
 * languages and options of its matchmaking convars, the region pings of the party's last search
 * and the match language the client gives its `cl_language`. Use the `MatchmakingSDK` instance.
 * @example
 * if (MatchmakingSDK.LobbyState === DOTALobbyState.READYUP && !MatchmakingSDK.HasAnswered) {
 * 	MatchmakingSDK.AcceptMatch()
 * }
 */
interface CMatchmaking {
	/** What the account's party does: nothing, searching for a match, or playing one. */
	get PartyState(): DOTAPartyState
	/** Whether the party searches for a match. */
	get IsFindingMatch(): boolean
	/**
	 * Where the lobby of the account's match stands: `READYUP` while the match found waits for its
	 * players to accept, `RUN` while it is played, `POSTGAME` after; `undefined` without one.
	 */
	get LobbyState(): Nullable<DOTALobbyState>
	/** Whether the current lobby is an event match, including while it waits for players to accept. */
	get IsEventMatch(): boolean
	/**
	 * Whether the account answered the match waiting for its players to accept, or
	 * {@link SkipMatch} is answering it.
	 */
	get HasAnswered(): boolean
	/**
	 * Whether the account subscribes to Dota Plus by the Game Coordinator's word, whatever the
	 * client shows; false without a party, which a search always has.
	 */
	get IsPlusSubscriber(): boolean
	/**
	 * Whether the Game Coordinator runs another version of the game than this client, which has
	 * to restart before it plays again: the game raised `gc_mismatched_version`, or the coordinator
	 * named its version since the SDK loaded and `steam.inf` holds another.
	 */
	get IsClientOutOfDate(): boolean
	/**
	 * Seconds left of the account's matchmaking cooldown, while the Game Coordinator refuses its
	 * searches; 0 when the account may search.
	 */
	get MatchDisabledFor(): number
	/**
	 * Whether the client can join the account's match again: it is played and the client is not on
	 * its server.
	 */
	get CanReconnect(): boolean
	/**
	 * Whether leaving the lobby of the account's match costs the account nothing, as the client
	 * decides it: the Game Coordinator says so, the match is not set up or played, its game is over,
	 * or, in an event match, another player left first or the match no longer counts.
	 */
	get CanLeaveSafely(): boolean
	/**
	 * Starts finding a match of `matchType` in `gameMode`, at the custom game difficulties of the
	 * mask `difficulties` where the mode has them: bit `level - 1` for each level, up to 128.
	 * `MatchFindingAnswered` brings the answer.
	 */
	StartFindingMatch(matchType: MatchType, gameMode: DOTAGameMode, difficulties?: bigint): void
	/** Stops the party's search. */
	StopFindingMatch(): void
	/** Accepts the match found for the party, as the client's accept button does. */
	AcceptMatch(): void
	/**
	 * Declines the match found for the party without a penalty and searches again, as the client's
	 * Dota Plus button "Queue again" does. Answers whether it did: not without
	 * {@link IsPlusSubscriber}, for a match already answered, or where the client does not offer the
	 * button within 5 seconds.
	 */
	SkipMatch(): Promise<boolean>
	/**
	 * Joins the account's match again while {@link CanReconnect}, as the client's Reconnect button
	 * does, and answers whether it tried.
	 */
	Reconnect(): boolean
	/**
	 * Leaves the lobby of the account's match while {@link CanLeaveSafely}, and answers whether it
	 * did. It does not disconnect from the match's server: `GameState.Disconnect` does.
	 */
	LeaveGame(): boolean
}
/** The account's matchmaking: the one {@link CMatchmaking}. */
declare const MatchmakingSDK: CMatchmaking
