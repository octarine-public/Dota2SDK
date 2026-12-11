// AUTO-GENERATED - do not edit.
/**
 * The rolling globe sideshow's dash: for its duration the rider's ball is pushed the way the hero
 * faces, {@link AccelerationMultiplier} times as hard and fast as a ride's push
 * (`dark_carnival_rolling_globe_arena`), and the hero catches its breath for
 * {@link CatchBreathDuration} after.
 */
declare class dark_carnival_rolling_globe_mad_dash extends Ability {
	/** How many times a ride's push the dash pushes the ball, in both speed and pull. */
	public get AccelerationMultiplier(): number
	/** Seconds the hero catches its breath once the dash ends. */
	public get CatchBreathDuration(): number
}
