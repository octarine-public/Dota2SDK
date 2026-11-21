// AUTO-GENERATED - do not edit.
/**
 * A target's walk out of a circle laid ahead of it, measured along its course from where it starts
 * walking out once it has seen the circle laid and reacted: what `CircleLead.AgainstDodge` reads.
 */
interface ICircleWalk {
	/** Units from where it starts walking out to the end of its course. */
	readonly Ahead: number
	/** Units it walks from then until the circle takes. */
	readonly Walk: number
	/** Seconds from then until the circle takes. */
	readonly Left: number
	/** Seconds its about-turn takes before it walks back (`Unit.TurnTimeForAngle`). */
	readonly TurnBack: number
	/** The circle's radius less the target's hull: as far from the centre as it stands whole inside. */
	readonly Holds: number
}
/**
 * Where a circle that takes what stands in it as it activates is centred on a target walking on,
 * as `IPredictOptions.CircleLead` says. Against a dodge, the target walks its course until the
 * cast point is over, it has reacted (`IPredictOptions.DodgeReaction`) and any hold on it ended;
 * the centre goes midway between the farthest it can then walk on and walk back before the circle
 * takes, yet near enough to that spot and to the end of its course to hold it whole at either. At
 * a share, it goes `IPredictOptions.CircleShare` of the way from the target to its course's end.
 * @example
 * lead.Place(out, target, timeline, input)
 */
declare class CircleLead {
	/**
	 * Units along the course from where the target starts walking out to the centre against its
	 * walk out (`ECircleLead.Dodge`); `NaN` to keep the centre on the end of the course: the target
	 * has no time to walk out, or the course runs farther than the circle can hold it walking on.
	 * @example
	 * const lead = CircleLead.AgainstDodge({ Ahead: 406, Walk: 406, Left: 1.25, TurnBack: 0.1, Holds: 351 })
	 * const centre = Number.isNaN(lead) ? courseEnd : reactsAt + lead
	 */
	public static AgainstDodge(walk: ICircleWalk): number
	/**
	 * Moves `out.CastPosition`, a circle of `input.Radius` centred on the end of `target`'s course
	 * (`out.TargetPosition`) as `timeline` lands it, back along the course as `input.CircleLead`
	 * says.
	 */
	public Place(out: PredictionOutput, target: IPredictionTarget, timeline: CastTimeline, input: PredictionInput): void
}
