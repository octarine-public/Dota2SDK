// AUTO-GENERATED - do not edit.
declare class modifier_oracle_prognosticate extends Modifier {
	/**
	 * Index of the rune spot Prognosticate shows now, as the game sends it (`NetworkArmor`); the
	 * SDK maps no index to a spot.
	 */
	public get CurrentLocation(): number
	/** Kind of rune Prognosticate shows now: the modifier's `NetworkDamage` read as a rune. */
	public get CurrentRuneType(): DOTA_RUNES
	/**
	 * Index of the rune spot Prognosticate shows next, as the game sends it
	 * (`NetworkMovementSpeed`); the SDK maps no index to a spot.
	 */
	public get NextLocation(): number
	/**
	 * Time of the next rune spawn Prognosticate shows, as the game sends it (`NetworkFadeTime`).
	 */
	public get NextSpawnTime(): number
	public get IsPurgable(): boolean
}
