// AUTO-GENERATED - do not edit.
/**
 * Per-unit prediction state: the positions of the last server ticks, the velocity they imply,
 * the motion or move order the unit is known to follow, and the version of the owner's abilities
 * that invalidates cached ability profiles. `Unit` creates one and the SDK updates it once per
 * `PostDataUpdate`.
 */
declare class UnitPrediction {
	/**
	 * Displacement over the last tick divided by its duration, in units per second; zero until
	 * two samples exist.
	 */
	public readonly Velocity: Vector3
	/** Grows whenever an ability of the unit changes level, talents included. */
	public AbilitiesVersion: number
	/** The blows on their way to the unit; `HealthAt` takes them off the health. */
	public readonly IncomingDamage: IncomingDamage
	/** The changes of its move speed on their way to the unit; `Unit.MoveSpeedAt` counts them from their landing. */
	public readonly IncomingSpeed: IncomingSpeed
	/** The prediction state of `owner`, which `Unit` creates as its `Unit.Prediction`. */
	constructor(owner: IMovingBody)
	/** The timeline the unit's own casts and responses are laid on. */
	public get Timeline(): CastTimeline
	/** The estimate of another unit's position the unit's timelines fill. */
	public get Estimate(): MovementPrediction
	/** Consecutive samples kept, at most 16. */
	public get SampleCount(): number
	/** Server tick of the last jump that walking cannot explain, `-1` if none was seen. */
	public get LastDiscontinuityTick(): number
	/**
	 * Whether our sight ruled out the course the unit, unseen, was last seen on: walked on, it
	 * would have come into a cell we see, and it was not seen there (`FogWatch`).
	 */
	public get CourseRuledOut(): boolean
	/**
	 * Changes of course per second the unit is expected to make (starts, stops and turns of its
	 * walk past `PredictionTuning.CourseTurn`): those it was seen to make, the older fading over
	 * `PredictionTuning.CourseMemory` seconds, weighed with `PredictionTuning.CoursePriorRate`,
	 * which a unit watched for little or long out of sight reads close to.
	 */
	public get CourseChangeRate(): number
	/** The point of the unit's last move order, while the order is being followed. */
	public get Destination(): Nullable<Vector3>
	/** The teleport, knockback, dash or lift the game shows the unit in right now. */
	public get Motion(): Nullable<Motion>
	/**
	 * Game time the last push, pull, lift, tow or carry on the unit ends, counting those the game
	 * shows and those expected through `ExpectMotion`; the current game time when nothing carries
	 * it.
	 */
	public get ForcedMotionUntil(): number
	/**
	 * Game time the last motion on the unit ends, its own dashes and teleports included (Mirana's
	 * Leap), counting those the game shows and those expected through `ExpectMotion`; the current
	 * game time when nothing moves it.
	 */
	public get MotionUntil(): number
	/**
	 * The unit's states as the game shows them: the server's mask while the unit is in sight; out of
	 * sight, the last one it sent with the states the modifiers that came on the unit since surely
	 * bring (`StateCarriers.SureOf`) and without those the ones that left alone could have brought -
	 * a cyclone lifting a Riki who fades in it makes him invulnerable until it ends, not before nor
	 * forever.
	 */
	public get StateMask(): bigint
	/** The states the unit is expected to be in right now, which `Unit.UnitStateMask` adds to `StateMask`. */
	public get ExpectedStateMask(): bigint
	/**
	 * Records that the unit is expected to hold `state` until the game time `until`, as right
	 * after a disable was cast at it and before the server confirms it, from `showsBy` on - the
	 * moment its effect lands. Not shown by `PredictionSDK.Tuning.ExpectationGrace` past that, it
	 * is dropped: the cast missed. A later call for the same state replaces the earlier one; a
	 * time that has passed clears it.
	 */
	public ExpectState(state: modifierstate, until: number, showsBy?: number): void
	/** Game time the expected `state` ends; `now` when none is expected. */
	public ExpectedStateUntil(state: modifierstate): number
	/**
	 * Game time the unit is expected to fall into `state` - the moment a cast of ours brings it,
	 * `now` once it shows; `Infinity` when none is expected.
	 */
	public ExpectedStateFrom(state: modifierstate): number
	/**
	 * Records that the unit is expected to be carried through `motion`, as right after a push of
	 * the local player's own was cast at it and before it lands (`Ability.MotionOn`): the unit's
	 * position past the motion's start follows it, after any motion it is in before. The motion
	 * the game shows with the modifier confirms and replaces it; not shown by
	 * `PredictionSDK.Tuning.ExpectationGrace` past its start, it is dropped: the push missed.
	 */
	public ExpectMotion(motion: Motion): void
	/** The unit is no longer expected to be carried through `motion`. */
	public ForgetMotion(motion: Motion): void
	/**
	 * Game time `state` ends (`StateMask`): the latest end of the modifiers created as it rose and
	 * of every modifier on the unit known to carry it, by its class or by what the game showed, so
	 * a second stun laid on a first counts. The current game time when the unit is not in the
	 * state; `Infinity` when nothing with a duration explains it.
	 */
	public StateUntil(state: modifierstate): number
	/**
	 * Networked position `ticksAgo` samples back, `0` being the latest; `undefined` beyond the
	 * history.
	 */
	public PositionAt(ticksAgo: number, out?: Vector3): Nullable<Vector3>
	/**
	 * How far in a straight line the unit is, by its latest networked position, from where it stood
	 * `seconds` before it; from the oldest position kept when the history, which starts anew at a
	 * jump, is shorter, and 0 with none before the latest.
	 * @example
	 * // the way the hero went over the last quarter of a second
	 * const went = hero.Prediction.WentIn(0.25)
	 */
	public WentIn(seconds: number): number
	/** Server tick of the sample `ticksAgo` back, `-1` beyond the history. */
	public TickAt(ticksAgo: number): number
	/**
	 * Mean velocity over the last `samples` samples, in units per second; zero with fewer than
	 * two samples.
	 * @example
	 * unit.Prediction.AverageVelocity(5)
	 */
	public AverageVelocity(samples: number, out?: Vector3): Vector3
	/**
	 * Where the unit is expected to be `delay` seconds from now: where a motion under way then has
	 * it (with `options.aim`, where an effect aimed at it goes); else on its way to `destination`
	 * along a path, or along its heading round what stands in its way while it moves. An unseen
	 * unit walks its heading on from its last sighting, `PredictionTuning.UnseenWalk` seconds at
	 * most; with its course unknown it stays there, or where it last could be once our sight ruled
	 * the course out (`Unit.CourseKnown`). A hold on its way stops the walk as it lands.
	 */
	public Predict(delay: number, destination: Nullable<Vector3>, options: IMovementOptions, out: MovementPrediction): MovementPrediction
	/**
	 * The route the unit is expected to walk over `duration` seconds as points every `step`
	 * seconds, the current position first.
	 */
	public PredictPath(duration: number, step: number, destination: Nullable<Vector3>, ignoreDestination: boolean): Path
	/**
	 * How far the unit walks from the game time `from` to `to` at the speed it is expected to have
	 * meanwhile (`Unit.MoveSpeedAt`), `percentage` more of it besides: its modifiers running out or
	 * fading, the changes on their way landing (`IncomingSpeed`). A time that has passed is walked
	 * at its speed now.
	 */
	public WalkDistance(from: number, to: number, percentage?: number): number
	/**
	 * Seconds the unit needs from the game time `from` to walk `distance` at the speed it is
	 * expected to have meanwhile, `percentage` more of it besides; `Infinity` without a speed to
	 * walk it with.
	 */
	public WalkTime(from: number, distance: number, percentage?: number): number
	/**
	 * An upper bound on how far the unit can be at the game time `to` from where it is at `from`,
	 * both from now on, for an effect placed round it at one moment and landing at the other. The
	 * motions it is in or expected to go through carry it their own way; whenever neither they nor
	 * a hold until `heldUntil` keep it, it walks at its expected speed (`WalkDistance`) any way.
	 */
	public ReachBetween(from: number, to: number, heldUntil: number): number
	/**
	 * How far the motions the unit is in or expected to go through carry it from the game time
	 * `from` to `to`; 0 while none does.
	 */
	public CarriedBetween(from: number, to: number): number
	/**
	 * Every cell the unit can reach within `delay` seconds, the turn it has to make first
	 * included: the set of places an enemy can be by then. A motion under way carries the unit
	 * to its end first; only the time left after it is walked. An unseen unit reaches from where
	 * it was last seen, for the time it has been out of sight too (`Unit.SeenAt`). The walk goes
	 * as far as the speed the unit has meanwhile takes it (`WalkDistance`): the region and its
	 * arrival times are those of its speed now over the seconds that walk as far.
	 */
	public PredictRegion(delay: number): ReachableRegion
	/**
	 * Which way the unit faces, in radians: the server's facing while it is seen; out of sight, the
	 * facing a lift set it down with since it was last seen, else the one it was last seen with.
	 */
	public get Facing(): number
}
