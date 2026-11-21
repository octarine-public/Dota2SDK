// AUTO-GENERATED - do not edit.
/**
 * The player resource: what the server keeps about every player of the match, by player ID.
 * `PlayerResource` is the one in the game, and an update of
 * {@link CPlayerResource.PlayerData} or {@link CPlayerResource.PlayerTeamData} fires
 * `PlayerResourceUpdated`.
 */
declare class CPlayerResource extends Entity {
	/**
	 * Each player's data (name, team, Steam ID, connection), indexed by player ID; a new array on
	 * each update.
	 */
	public PlayerData: Nullable<PlayerData>[]
	/**
	 * Where the SDK expects each player's hero to respawn, by player ID: one of the team's spawn
	 * points, picked by the team's deaths, its player count and the order of respawn times.
	 * `undefined` while a player's `RespawnSeconds` is negative or the team has no spawn point;
	 * worked out again on each update of either array.
	 */
	public RespawnPositions: Nullable<Vector3>[]
	/**
	 * Each player's team data (selected hero, team slot, kills, respawn time, lane roles),
	 * indexed by player ID; a new array on each update.
	 */
	public PlayerTeamData: Nullable<PlayerTeamData>[]
	/** {@link PlayerData} of `playerID`; `undefined` when there is none. */
	public GetPlayerDataByPlayerID(playerID: number): Nullable<PlayerData>
	/** {@link PlayerTeamData} of `playerID`; `undefined` when there is none. */
	public GetPlayerTeamDataByPlayerID(playerID: number): Nullable<PlayerTeamData>
}
/** The game's player resource, or `undefined` while there is none. */
declare let PlayerResource: Nullable<CPlayerResource>
