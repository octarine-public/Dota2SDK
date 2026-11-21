// AUTO-GENERATED - do not edit.
/**
 * An object kind the Game Coordinator keeps for the account: the `typeID` of `SharedObjectChanged`,
 * which fires for `GameAccountClient`, `Party`, `Lobby`, `PartyInvite`, `PlayerChallenge`,
 * `LobbyInvite` and `StaticLobby` only.
 */
declare const enum SOType {
	EconItem = 1,
	EconGameAccountClient = 7,
	DropRateBonus = 38,
	ItemTournamentPassport = 42,
	GameAccountClient = 2002,
	Party = 2003,
	Lobby = 2004,
	PartyInvite = 2006,
	GameHeroFavorites = 2007,
	MapLocationState = 2008,
	PlayerChallenge = 2010,
	LobbyInvite = 2011,
	/**
	 * What stays fixed for a lobby's members: `all_members` gives each one's name and party, at
	 * the index the member has in `Lobby`'s `all_members`.
	 */
	StaticLobby = 2014
}
