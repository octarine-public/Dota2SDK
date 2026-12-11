// AUTO-GENERATED - do not edit.
/**
 * A drop of the rolling globe sideshow (`DarkCarnivalSDK.RollingGlobeDrops`): a thinker that falls
 * straight down but for the gusts, which carry every drop but a bomb at its own share of their
 * speed. A hero on a ball catches it within `catch_radius` once it is down to `catch_height`
 * (`dark_carnival_rolling_globe_arena`), and on after it lands, for as long as it lies on the
 * arena: it stays until it is caught, a gust blows it off or the round ends. A bomb is not caught
 * and blows up right under where it was dropped.
 * @example
 * const arena = EntityManager.GetEntitiesByClass(dark_carnival_rolling_globe_arena)[0]
 * for (const drop of DarkCarnivalSDK.RollingGlobeDrops) {
 * 	if (arena !== undefined && drop.Kind === EDarkCarnivalRollingGlobeDrop.Coin) {
 * 		console.log(drop.PositionAt(drop.ReachesAt(arena.CatchHeight)))
 * 	}
 * }
 */
interface DarkCarnivalRollingGlobeDrop {
	/**
	 * The `particles/gameplay/rolling_globe_drop.vpcf` it falls as: its height and fall speed on
	 * control point 1, what it is on control point 2.
	 */
	readonly Particle: DotaNetworkedParticle
	/** The game time the client saw it appear, the time its fall began. */
	readonly CreatedAt: number
	/** What it is; `undefined` until the game has put it on the particle. */
	get Kind(): Nullable<EDarkCarnivalRollingGlobeDrop>
	/**
	 * The height its fall began at; 0 until the game has put it on the particle, kept once the game
	 * clears it as the drop lands.
	 */
	get DropHeight(): number
	/**
	 * How fast it falls, per second; 0 until the game has put it on the particle, kept once the game
	 * clears it as the drop lands.
	 */
	get FallSpeed(): number
	/** The point of the floor under it: its thinker's position; invalid until the client has it. */
	get Position(): Vector3
	/**
	 * The share of a gust's speed it drifts at: 0 for a bomb, which the gusts leave where it is;
	 * otherwise what its drift under the gusts so far shows, the middle of the arena's
	 * `WindScaleMin` and `WindScaleMax` until a gust has carried it.
	 */
	get WindScale(): number
	/** The game time it reaches the floor. */
	get LandsAt(): number
	/** Its height above the floor at the game time `time`. */
	HeightAt(time: number): number
	/** The game time it falls to `height`; `Infinity` until its fall speed is known. */
	ReachesAt(height: number): number
	/**
	 * The point of the floor under it at the game time `time`, carried on by the gust blowing now
	 * (`DarkCarnivalSDK.RollingGlobeWind`); written into `out`.
	 */
	PositionAt(time: number, out?: Vector3): Vector3
}
