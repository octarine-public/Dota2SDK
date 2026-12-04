// AUTO-GENERATED - do not edit.
/**
 * The game mode of a Dark Carnival run: the round under way, what it counts and each player's
 * state. A field answers its default until the server sends it.
 */
declare class DarkCarnivalGameMode extends DOTABaseGameMode {
	/** The number of the round under way. */
	public readonly RoundNumber: number
	/** Seconds left of the current phase; -1 while the phase has no time limit. */
	public readonly PhaseTimeLeft: number
	/** Enemies the round counts, as the server sends it. */
	public readonly EnemyCount: number
	/** Enemies killed in the round. */
	public readonly EnemiesKilled: number
	/** Breakable objects the round counts, as the server sends it. */
	public readonly BreakableCount: number
	/** Gold the round has paid out. */
	public readonly GoldRewarded: number
	/** Experience the round has paid out. */
	public readonly XPRewarded: number
	/** The round's score so far. */
	public readonly RoundScore: number
	/** The highest score the round can reach. */
	public readonly RoundMaxScore: number
	/** Each player's state in the run, indexed by player ID; a new array on each update. */
	public PlayerData: DarkCarnivalPlayerData[]
}
