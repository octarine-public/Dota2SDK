// AUTO-GENERATED - do not edit.
/**
 * A power-up rune spot. When it is created and each time its spawn times change, it writes
 * `MaxDuration("seconds")` to `Runes.PowerUpSpawnEverySeconds` and `MaxDuration()` to
 * `Runes.PowerUpSpawnEveryMinutes`.
 */
declare class RuneSpawnerPowerup extends RuneSpawner {
	/** Whether the spot's next rune is a water rune; false until the server sends it. */
	public readonly NextRuneIsWater: boolean
	/** Always `RuneSpawnerType.Powerup`. */
	public readonly Type = RuneSpawnerType.Powerup
}
