// AUTO-GENERATED - do not edit.
/**
 * Bramble Maze: a maze of brambles laid round the point it is cast at; a bramble roots the first
 * enemy that comes within its `latch_range` for `latch_duration` and is gone. The maze has no
 * bramble in its middle: laid on a standing target, it roots nothing.
 */
declare class dark_willow_bramble_maze extends Ability {
	public get ActivationDelay(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** A bramble roots the first to come to it, as long as it stands. */
	public StandsFor(_states: bigint): number
	public get AppliesUnitState(): bigint
	public GetBaseActivationDelayForLevel(level: number): number
	/** How many brambles the maze lays: `placement_count`, as far as the game's table goes. */
	public get BrambleCount(): number
	/**
	 * How near a bramble the edge of a unit has to come for it to root it: `latch_range`, the
	 * unit's hull added by the caller.
	 */
	public get LatchRange(): number
	/**
	 * Writes into `out` where bramble `index` stands off the point the maze is cast at: 0 is the
	 * first to grow, `BrambleCount` minus 1 the last.
	 * @example
	 * const at = maze.BrambleOffset(0, new Vector3()).AddForThis(castPoint)
	 */
	public BrambleOffset(index: number, out: Vector3): Vector3
	/**
	 * Seconds from the end of the cast point until bramble `index` may root: the first grows
	 * `initial_creation_delay` on and roots `latch_creation_delay` after it grows
	 * (`ActivationDelay`); each next one grows a think of the maze later, `latch_creation_interval`
	 * rounded up to the server's ticks.
	 */
	public BrambleDelay(index: number): number
}
