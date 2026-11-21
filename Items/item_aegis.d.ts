// AUTO-GENERATED - do not edit.
declare class item_aegis extends Item {
	/**
	 * Game time in seconds the server sets as the Aegis's reclaim time; `Cooldown` counts down to
	 * it. 0 until the server sends one.
	 */
	public readonly ReclaimTime: number
	public get Cooldown(): number
	/**
	 * Seconds the Aegis stays with its bearer before it disappears: `disappear_time`, or
	 * `disappear_time_turbo` in Turbo. `MaxDuration` gives the same.
	 */
	public get Duration(): number
	public get MaxDuration(): number
	/** Seconds from its bearer's death to coming back to life: `reincarnate_time`. */
	public get ReincarnateTime(): number
}
