// AUTO-GENERATED - do not edit.
/**
 * A gust of the rolling globe sideshow (`DarkCarnivalSDK.RollingGlobeWind`): it carries every ball
 * one way on top of its own roll, rising to {@link Speed} over {@link RampTime} from
 * {@link StartsAt} and dying down over the same before {@link EndsAt}. Drops but bombs drift with
 * it, each at its own share (`DarkCarnivalRollingGlobeDrop.WindScale`). The gust that blows as the
 * round ends blows at the arena's `FinalWindSpeed` until the riders are off.
 * @example
 * const wind = DarkCarnivalSDK.RollingGlobeWind
 * console.log(wind?.DriftBetween(GameState.RawGameTime, wind.EndsAt))
 */
declare class DarkCarnivalRollingGlobeWind {
	/**
	 * The `particles/units/heroes/hero_windrunner/windrunner_gale_force_owner.vpcf` the arena
	 * shows it with: control point 3 is turned a quarter of a circle short of the way it blows.
	 */
	public readonly Particle: DotaNetworkedParticle
	/** The game time it began to blow. */
	public readonly StartsAt: number
	/** Seconds a gust takes to rise to its full strength, and to die down: the server's own. */
	public static readonly RampTime = 0.3
	/** How fast it carries a ball at its full strength. */
	public get Speed(): number
	/** Seconds it blows; `Infinity` for the gust that blows as the round ends. */
	public get Duration(): number
	/** The game time it has died down. */
	public get EndsAt(): number
	/** The way it blows over the floor, a unit vector; invalid until the game has turned the particle. */
	public get Direction(): Vector3
	/** Its share of its full strength at the game time `time`, from 0 to 1. */
	public StrengthAt(time: number): number
	/** How fast it carries a ball at the game time `time`, written into `out`. */
	public VelocityAt(time: number, out?: Vector3): Vector3
	/** How far it carries a ball from the game time `from` to `to`, written into `out`. */
	public DriftBetween(from: number, to: number, out?: Vector3): Vector3
	/**
	 * How far a gust of `duration` seconds has carried a ball in its first `seconds`, in seconds
	 * of its full strength: its rise and its dying down count for less.
	 * @example
	 * const drift = arena.WindSpeed * DarkCarnivalRollingGlobeWind.Blown(1, arena.WindDuration)
	 */
	public static Blown(seconds: number, duration: number): number
}
