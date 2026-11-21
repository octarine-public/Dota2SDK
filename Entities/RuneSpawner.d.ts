// AUTO-GENERATED - do not edit.
/**
 * The base of the rune spots (`RuneSpawnerBounty`, `RuneSpawnerPowerup`, `RuneSpawnerXP`): the
 * side of the map a spot is on, and the times of its last spawn and its next.
 */
declare class RuneSpawner extends Entity {
	/**
	 * Positions of rune spots, each with the side it counts as: a spawner within 10 units of one
	 * on x and y takes that side as its {@link Location}.
	 */
	public static readonly Locations: [Vector3, ERuneSpawnerLocation][]
	/**
	 * Time in seconds of the spot's last spawn, as the server sends it; -1 until it does.
	 * @readonly
	 */
	public LastSpawnTime: number
	/**
	 * Time in seconds of the spot's next spawn: the server's value plus one tick
	 * (`GameState.TickInterval`); -1 until it sends one.
	 * @readonly
	 */
	public NextSpawnTime: number
	/**
	 * Which runes the spot makes; `RuneSpawnerType.Invalid` on the base, a kind of its own on
	 * each subclass.
	 * @readonly
	 */
	public readonly Type: RuneSpawnerType
	/**
	 * The side the spot counts as, `TOP` or `BOT`, from {@link Locations}; `Invalid` until its
	 * position matches one.
	 * @readonly
	 */
	public Location: ERuneSpawnerLocation
	/**
	 * Seconds into the current spawn interval: the game clock (`GameRules.GameTime`) modulo
	 * `MaxDuration("seconds")`, with one interval added to the clock while the game is not in
	 * progress.
	 */
	public get ModuleTime(): number
	/**
	 * Seconds left of the current spawn interval: `MaxDuration("seconds")` less
	 * {@link ModuleTime}.
	 */
	public get Remaining(): number
	/**
	 * With `"seconds"`, the seconds from {@link LastSpawnTime} to {@link NextSpawnTime}, at least
	 * 0; until the server sends them, a subclass takes `CreateTime` and a time worked out from the
	 * game clock and `Runes` instead, and the base answers 0. With `"minutes"`, the default, the
	 * same span in minutes.
	 */
	public MaxDuration(timeType?: "seconds" | "minutes"): number
	/** As `Entity.UpdatePositions`, then {@link UpdatePositionByEntityCreated}. */
	public UpdatePositions(parentTransform?: Matrix3x4): void
	/**
	 * Sets {@link Location} to the side of the entry of {@link Locations} within 10 units of the
	 * networked position on x and y; leaves it as it is when there is none.
	 */
	public UpdatePositionByEntityCreated(): void
}
