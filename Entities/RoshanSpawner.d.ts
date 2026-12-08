// AUTO-GENERATED - do not edit.
/**
 * Roshan's spawner: which pit Roshan is in, where he is while he walks between them, and the
 * handle of the current Roshan. `Roshan.Spawner` holds the one in the game.
 */
declare class RoshanSpawner extends Entity {
	/**
	 * Seconds into the game Roshan first moves to the other pit: the match's
	 * `dota_roshan_initial_move_timer`, 899 when the game has no such convar. Until
	 * `GameState.RawGameTime` passes it, {@link LocationType} stays `TOP`.
	 */
	public static get InitialTime(): number
	/** Seconds of game time between two of Roshan's upgrades. */
	public static get UpgradeRate(): number
	/**
	 * Upgrades Roshan has had so far: the whole {@link UpgradeRate}s in `GameRules.GameTime`, 0
	 * while that clock is negative.
	 */
	public static get Upgrades(): number
	/**
	 * Seconds until Roshan next changes pits by the clock: to {@link InitialTime} before that has
	 * passed, then to the end of the current 300 seconds of `GameRules.GameTime`. Through pre-game,
	 * while that clock is negative, it comes out short by twice the seconds left to 0.
	 */
	public static get TimeUntilNextMove(): number
	/** Whether Roshan is walking from one pit to the other, the move told by the day turning to night or back. */
	public IsMovingRoshan: boolean
	/**
	 * Whether the walking guess has run into ground the local team sees with no Roshan there, from
	 * the moment it waits at the edge of that vision until it has walked back into the fog for a
	 * moment: he is not where it says, so it is better not drawn meanwhile. Fog flickering at the
	 * edge of the vision neither shows it nor starts another wait.
	 */
	public IsPredictionInSight: boolean
	/** Where Roshan is taken to be on the last tick: seen, where he is; unseen, walked along the map's route. */
	public readonly RoshanPrediction: Vector3
	/** `RoshanPrediction` glided on to the current frame, for drawing between two ticks. */
	public readonly RoshanVisualPrediction: Vector3
	/** How many times Roshan has been killed; 0 until the server sends it. */
	public readonly KillCount = 0
	/** The team that last killed Roshan; `Team.None` until the server sends it. */
	public readonly LastKillerTeam: Team
	/**
	 * Handle of the current Roshan, which {@link Roshan} resolves; `EntityManager.INVALID_HANDLE`
	 * until the server sends it.
	 */
	public readonly RoshanHandle: number
	/** The unit {@link RoshanHandle} names; `undefined` while it names none on this client. */
	public get Roshan(): Nullable<Unit>
	/**
	 * The top pit: where the map's `RoshanLocation2` stands, or the spawner's own position while
	 * there is none.
	 */
	public get TOPLocation(): Vector3
	/**
	 * The bottom pit: where the map's `RoshanLocation1` stands, or the spawner's own position
	 * while there is none.
	 */
	public get BOTLocation(): Vector3
	/** Ignored: setting it changes nothing, and it reads `undefined`. */
	public set CustomGlowColor(_: Nullable<Color>)
	/** Ignored: setting it changes nothing, and it reads `undefined`. */
	public set CustomDrawColor(_: Nullable<[Color, RenderMode]>)
	/**
	 * The pit Roshan is in by the clock: `ERoshanLocation.TOP` until {@link InitialTime} has
	 * passed, then `BOT` at night and `TOP` by day (`GameRules.IsNightGameTime`).
	 */
	public get LocationType(): ERoshanLocation
	/**
	 * Where Roshan is taken to be: while he walks between the pits ({@link IsMovingRoshan}),
	 * {@link RoshanVisualPrediction} during a draw and {@link RoshanPrediction} otherwise; else
	 * the pit {@link LocationType} names.
	 */
	public get Position(): Vector3
}
