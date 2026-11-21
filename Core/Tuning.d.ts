// AUTO-GENERATED - do not edit.
/** Coefficients the prediction core reads. */
declare class PredictionTuning {
	/**
	 * Largest per-tick displacement, in units, that position quantization alone can produce: the
	 * wire step is 1/32 per axis, so 1/16 bounds the two axes together; a standing unit does not
	 * move at all.
	 */
	public PositionQuantization: number
	/** Least `HitProbability` that counts as `EHitChance.High`; 0.7 by default. */
	public HitChanceHigh: number
	/** Least `HitProbability` that counts as `EHitChance.Medium`. */
	public HitChanceMedium: number
	/** Least `HitProbability` that counts as `EHitChance.Low`; below it a cast is impossible. */
	public HitChanceLow: number
	/**
	 * Radians a walking unit's facing has to turn off its course to count as a change of course
	 * (`Unit.CourseChangeRate`); 45 degrees by default.
	 */
	public CourseTurn: number
	/**
	 * Seconds after a change of course within which the turn still settling counts with it: over
	 * three ticks and short of four, clear of where the ticks fall.
	 */
	public CourseSettle: number
	/** Seconds over which the changes of course a unit was seen to make, and the time it was watched, fade. */
	public CourseMemory: number
	/** Changes of course per second expected of a unit watched for little. */
	public CoursePriorRate: number
	/** Seconds of watching the prior rate counts for. */
	public CoursePriorWeight: number
	/**
	 * Seconds a unit walks on after a circle is laid in its way before it starts walking out of
	 * it: a player's reaction to the effect appearing, the latency of the player's client with
	 * it (`CircleLead`). 0.25 by default; `IPredictOptions.DodgeReaction` overrides it for a cast.
	 */
	public DodgeReaction: number
	/**
	 * Seconds either side of the moment a projectile passes a unit over which the unit counts as in
	 * its way: near the path at either end of that span, or crossing the path meanwhile.
	 */
	public CollisionTimeMargin: number
	/** `HitProbability` given to a target that is not visible but whose last known position the shape covers. */
	public UnseenHitProbability: number
	/**
	 * Seconds an unseen unit is walked along its heading from where it was last seen, around what
	 * stands in its way (`FogRoute`); past them it is kept where the walk got to. 3 by default.
	 */
	public UnseenWalk: number
	/** Seconds ahead a unit looks for threats reaching it along its predicted path. */
	public ThreatHorizon: number
	/**
	 * Seconds a threat stays after its shape ended, so the `entity_hurt` the game reports for it
	 * still finds it: a margin for a report that lags behind the impact.
	 */
	public ThreatLinger: number
	/**
	 * Seconds past its landing time a blow in `IncomingDamage`, or a change of speed in
	 * `IncomingSpeed`, waits for the game to confirm it before it is dropped: six ticks cover a
	 * report held back by lag.
	 */
	public DamageLandingGrace: number
	/**
	 * Seconds past the moment an expected state or push (`UnitPrediction.ExpectState`,
	 * `ExpectMotion`) should have shown on its unit that the expectation waits for the game to show
	 * it before it is dropped as missed; 0.2 by default.
	 */
	public ExpectationGrace: number
	/**
	 * How many `GameState.AnswerLag`s an order is given to show in the game's own state before it
	 * is taken as lost, 2 by default: an invoked spell appears in its slot, a unit ordered to move
	 * starts moving, the turn it makes first added to its wait. A lost move order is dropped from
	 * `UnitPrediction.Destination`; its wait starts over while the unit cannot move.
	 */
	public OrderAnswerMargin: number
	/**
	 * Seconds between the samples that measure how a unit flying as a projectile moves, and
	 * between the points its path is predicted at. The game rounds networked positions to
	 * whole units, so samples a tick apart drown the acceleration in that rounding; six ticks
	 * apart it comes out within a tenth, and the path is answered within the first fifth of
	 * a second of the flight.
	 */
	public FlightSampling: number
}
