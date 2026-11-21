// AUTO-GENERATED - do not edit.
/**
 * A bounty rune spot. When it is created and each time its spawn times change, it writes
 * `MaxDuration("seconds")` to `Runes.BountySpawnEverySeconds` and `MaxDuration()` to
 * `Runes.BountySpawnEveryMinutes`.
 */
declare class RuneSpawnerBounty extends RuneSpawner {
	/**
	 * The side the spot counts as, `TOP` or `BOT`, from `RuneSpawner.Locations`; `Invalid` until
	 * its position matches one.
	 */
	public Location: ERuneSpawnerLocation
	/** Always `RuneSpawnerType.Bounty`. */
	public readonly Type = RuneSpawnerType.Bounty
}
