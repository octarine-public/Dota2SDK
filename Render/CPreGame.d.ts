// AUTO-GENERATED - do not edit.
/**
 * The hero selection screen: the roster header both teams pick under, and the screens the game
 * swaps through it — hero grid, strategy time, player draft and ability draft.
 *
 * A coach slot only takes part in layout while that team has a coach, so its rectangle is
 * undefined the rest of the time; there is nothing to ask the game about separately.
 */
interface CPreGame extends CHUDSection {
	/** The whole hero selection screen. */
	get PreGame(): Nullable<Rectangle>
	/** The roster header carrying both teams and the clock. */
	get Header(): Nullable<Rectangle>
	/** The clock block between the two rosters. */
	get Center(): Nullable<Rectangle>
	/** The countdown label itself. */
	get Clock(): Nullable<Rectangle>
	/** The Radiant coach slot; undefined while that team has no coach. */
	get RadiantCoach(): Nullable<Rectangle>
	/** The Dire coach slot; undefined while that team has no coach. */
	get DireCoach(): Nullable<Rectangle>
	/** True while the Radiant coach slot takes part in layout. */
	get HasRadiantCoach(): boolean
	/** True while the Dire coach slot takes part in layout. */
	get HasDireCoach(): boolean
	/** The hero grid and the pick controls beside it. */
	get HeroGrid(): Nullable<Rectangle>
	/** The strategy-time screen. */
	get StrategyScreen(): Nullable<Rectangle>
	/** The pre-game `PlayerDraftScreen`; undefined while it takes part in no layout. */
	get PlayerDraftScreen(): Nullable<Rectangle>
	/** The ability draft screen. */
	get AbilityDraft(): Nullable<Rectangle>
	/** The Radiant/Dire side picker of a lobby. */
	get TeamPicker(): Nullable<Rectangle>
	/** The lane-selection minimap under the hero grid. */
	get Minimap(): Nullable<Rectangle>
	/** Counts both rosters while the reading is open, so the first script to ask sees them. */
	Refresh(): void
	/**
	 * Each Radiant roster slot of the header, in the game's order; undefined for one out of
	 * layout. Every read of the list rewrites and hands out the same array.
	 */
	get RadiantPlayers(): Nullable<Rectangle>[]
	/** {@link CPreGame.RadiantPlayers} for the Dire. */
	get DirePlayers(): Nullable<Rectangle>[]
	/** Each Radiant roster slot's hero image, listed as {@link CPreGame.RadiantPlayers} is. */
	get RadiantPlayersHeroImages(): Nullable<Rectangle>[]
	/** {@link CPreGame.RadiantPlayersHeroImages} for the Dire. */
	get DirePlayersHeroImages(): Nullable<Rectangle>[]
	/** Each Radiant roster slot's player name, listed as {@link CPreGame.RadiantPlayers} is. */
	get RadiantPlayersNames(): Nullable<Rectangle>[]
	/** {@link CPreGame.RadiantPlayersNames} for the Dire. */
	get DirePlayersNames(): Nullable<Rectangle>[]
	/** Each Radiant roster slot's hero name, listed as {@link CPreGame.RadiantPlayers} is. */
	get RadiantPlayersHeroNames(): Nullable<Rectangle>[]
	/** {@link CPreGame.RadiantPlayersHeroNames} for the Dire. */
	get DirePlayersHeroNames(): Nullable<Rectangle>[]
	/** Each Radiant roster slot's `LaneSelection`, listed as {@link CPreGame.RadiantPlayers} is. */
	get RadiantPlayersRoles(): Nullable<Rectangle>[]
	/** {@link CPreGame.RadiantPlayersRoles} for the Dire. */
	get DirePlayersRoles(): Nullable<Rectangle>[]
	DebugDraw(): void
}
