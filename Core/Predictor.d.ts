// AUTO-GENERATED - do not edit.
/**
 * The prediction core: one cast, placed and scored. The mode follows the profile in the input:
 * a unit target gets a timeline and a hit check; a shape is placed on the target's predicted
 * position (a delayed circle as `CircleLead` says), cut to range, checked for collisions and
 * scored by how much of the target's reachable region it covers; an area around the caster asks
 * who will be inside. It looks no unit up itself: the ones it weighs come in its input. Each
 * ability owns one (`AbilityPrediction.Core`).
 */
declare class CastPredictor {
	/** `HitChance` for a probability, by the tuned thresholds. */
	public static ChanceOf(probability: number): EHitChance
	/**
	 * Fills `out` with the prediction of the cast `input` describes and returns it: an area round
	 * the caster, a cast at a unit (the nearest it can hit when no target is given), a shape placed
	 * on the target, a cast at `input.TargetPosition`, or, with neither target nor point, the shape
	 * placed on whichever candidate covers the most units.
	 */
	public Predict(input: PredictionInput, out: PredictionOutput): PredictionOutput
	/**
	 * Scores a cast at `position`, a point the caller picks rather than the core, against `target`
	 * as `Predict` scores its own placement: the shape a cast there covers as it lands, what stands
	 * in its way and how likely the target is inside. Nothing is moved to take the target or more
	 * units: a line keeps its direction through the point, cut to its range, and
	 * `out.CastPosition` stays `position`.
	 */
	public PredictAt(input: PredictionInput, out: PredictionOutput, target: IPredictionTarget, position: Vector3): PredictionOutput
	/**
	 * Fills `out.AoeTargets` with the candidates the shape covers when it lands, the target first.
	 * Exposed for strategies that place their own shape.
	 */
	public CollectCovered(input: PredictionInput, out: PredictionOutput): void
	/**
	 * Scores the placement in `out` against `target` into `out.HitProbability` and `HitChance`:
	 * impossible when blocked, unable to affect it as it lands, or cast from farther than the caller
	 * walks (`IPredictOptions.ApproachSearchRange`); immobile when it cannot leave. Else it keeps its
	 * course at a chance falling with `Unit.CourseChangeRate` over the time to the hit and unseen (none
	 * with its course unknown), where predicted, or is anywhere it can reach, by the ground the shape
	 * covers. A projectile that stops at units hits only if none turns into its way. For strategies.
	 */
	public Evaluate(input: PredictionInput, out: PredictionOutput, target: IPredictionTarget): void
	/** Whether the placement in `out` still covers a unit of hull `hull` standing at `position`. */
	public Covers(out: PredictionOutput, position: Vector3, hull: number): boolean
	/**
	 * Whether `placed`, a cast already on its way, still flies clear to its target as `input` sees
	 * the world now: nothing it stops at comes first along its own line but units of `takes`, as good
	 * as the target to the caller.
	 */
	public Clear(input: PredictionInput, placed: PredictionOutput, takes?: readonly IPredictionTarget[]): boolean
}
