// AUTO-GENERATED - do not edit.
/**
 * The game mode of a Dark Carnival match: the room the party is in, the round and each player's
 * shop and lives. The walls it raises between the rooms are in `GridNav`, so paths go round them.
 */
declare class DOTADarkCarnivalGameMode extends DOTABaseGameMode {
	/** The phase the match is in. */
	public readonly GameState: EFunhouseGameState
	/** The round the party is on, from 1; 0 before the first. */
	public readonly RoundNumber: number
	/**
	 * The ID of the round's encounter in the game's `scripts/dark_carnival_game_mode_encounters.vdata`;
	 * -1 before the first.
	 */
	public readonly EncounterID: number
	/** The handle of the match's affix manager. */
	public readonly AffixManagerHandle: number
	/** The handles of the round's bosses. */
	public readonly BossHandles: number[]
	/**
	 * The seconds left of the phase the match is in when it has a set length, such as a round to
	 * survive or a sideshow's countdown; -1 when it has none.
	 */
	public readonly PhaseTimeLeft: number
	/** The enemies standing in the arena: up with each wave, down with each kill. */
	public readonly EnemyCount: number
	/** The breakable crates in the arena. */
	public readonly BreakableCount: number
	/** The enemies the heroes killed this round. */
	public readonly EnemiesKilled: number
	/** The points the party scored this round. */
	public readonly RoundScore: number
	/** The points this round can give. */
	public readonly RoundMaxScore: number
	/** The experience this round gave each hero so far. */
	public readonly XPRewarded: number
	/** The gold this round gave each hero so far, its reward at the end included. */
	public readonly GoldRewarded: number
	/** The handle of the round's optional objective. */
	public readonly OptionalObjectiveHandle: number
	/** Each player's state, indexed by player ID; a new array after each change. */
	public get PlayerData(): readonly DarkCarnivalPlayerData[]
	/**
	 * The stars of each round, indexed by round number from the starting room's; a round has its
	 * entry once it ends. A new array after each change.
	 */
	public get RoundProgress(): readonly DarkCarnivalRoundProgress[]
	/**
	 * The objective {@link OptionalObjectiveHandle} names; `undefined` while the round has none.
	 */
	public get OptionalObjective(): Nullable<DarkCarnivalOptionalObjective>
	/** The entity {@link AffixManagerHandle} names; `undefined` while it names none. */
	public get AffixManager(): Nullable<DarkCarnivalAffixManager>
	/** {@link PlayerData} of `playerID`; `undefined` when there is none. */
	public GetPlayerData(playerID: number): Nullable<DarkCarnivalPlayerData>
	/**
	 * The relic of class `class_` among `playerID`'s relics; `undefined` without one.
	 * @example
	 * const rotor = gameMode.GetRelicByClass(hero.PlayerID, item_dark_carnival_relic_raging_rotor)
	 */
	public GetRelicByClass<T extends Item>(playerID: number, class_: Constructor<T>): Nullable<T>
}
