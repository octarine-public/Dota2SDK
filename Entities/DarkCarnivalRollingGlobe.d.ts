// AUTO-GENERATED - do not edit.
/** The rolling globe sideshow of a Dark Carnival match: heroes ride balls and catch coins. */
declare class DarkCarnivalRollingGlobe extends DarkCarnivalEventRound {
	/** Each player's ride, by player ID, as the game numbers it. */
	public readonly RiderStates: number[]
	/** The coins each player caught, by player ID. */
	public readonly CoinsCaught: number[]
	/**
	 * The arena's floor, from the bounds its map gives it (`rolling_globe_arena_bounds`): a ball
	 * whose rider leaves it falls. `undefined` until the client has loaded the arena's map.
	 * @example
	 * const floor = globe.Floor
	 * const safe = floor !== undefined && floor.Contains(Vector2.FromVector3(hero.Position))
	 */
	public get Floor(): Nullable<Rectangle>
}
