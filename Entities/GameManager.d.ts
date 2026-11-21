// AUTO-GENERATED - do not edit.
/** The match's game manager entity: which heroes are available. */
declare class CGameManager extends Entity {
	/** One availability flag per hero, in the order the server sends them. */
	public CurrentHeroAvailable: boolean[]
	/**
	 * Same as `GameRules.LobbyGameName`; empty without `GameRules`.
	 * @deprecated
	 */
	public get LobbyGameName(): string
	/**
	 * Same as `GameRules.LobbyLeagueID`; 0 without `GameRules`.
	 * @deprecated
	 */
	public get LobbyLeagueID(): number
	/**
	 * Same as `GameRules.IsLobbyGame`; false without `GameRules`.
	 * @deprecated
	 */
	public get IsLobbyGame(): boolean
}
