// AUTO-GENERATED - do not edit.
/** What a script may refine about one prediction; every field has a default the ability chooses. */
interface IPredictOptions {
	/** Units to consider for area coverage and collisions instead of the ones in reach. */
	readonly Candidates?: readonly IPredictionTarget[]
	/**
	 * What the placement aims for; `Target` by default. `MostTargets` moves a circle to enclose the
	 * target and the visible candidates, dropping the one farthest from the target until its radius
	 * holds the rest; other shapes ignore it. A cast under way is taken back only when it catches
	 * fewer than `MinTargets` of `Candidates` (`Ability.StillCatches`).
	 */
	readonly Goal?: EPredictionGoal
	/** Least units the shape must cover for `CastPredicted` to cast; 1 by default. */
	readonly MinTargets?: number
	/** Least `HitChance` for `CastPredicted` to cast; `Medium` by default. */
	readonly MinHitChance?: EHitChance
	/** Place a line as if the caster blinked next to the target first. */
	readonly UseBlink?: boolean
	/** Extra distance from the caster the cast may start from, such as a blink about to happen. */
	readonly ExtraRangeFromCaster?: number
	/** Cast from here instead of from the caster's position. */
	readonly SourcePosition?: Vector3
	/** Seconds added to the timeline before the effect lands, such as a combo step in front. */
	readonly Delay?: number
	/**
	 * Time the cast as one whose order goes now (`PrepareOrder`'s `now`), ahead of what the
	 * humanizer still finishes of the orders sent; off by default.
	 */
	readonly Now?: boolean
	/**
	 * Time the cast as an escape's order (`ICastTimelineOptions.escape`): ahead of a script's orders
	 * still waiting, with no pause or reaction of its caster's, over what the caster is casting
	 * (`waitForCast` off); off by default.
	 */
	readonly Escape?: boolean
	/**
	 * Walk into cast range when the target is out of it (`ICastTimelineOptions.approach`); on by
	 * default. Off times the cast as one that goes from where the caster stands: a circle pulled into
	 * range takes a target past it with no walk, and lands that much sooner.
	 * @example
	 * // The point is in range already: when does a cast at it land?
	 * const lands = ability.Predict(enemy, { Approach: false }).HitTime
	 */
	readonly Approach?: boolean
	/**
	 * Farthest a walk into range is looked for over the grid, in a straight line
	 * (`ICastTimelineOptions.approachSearchRange`), and the farthest the caller takes a walk at
	 * all: a placement cast from a spot farther away has no chance to hit (`EHitChance.Impossible`),
	 * the ground the target reaches over that walk never searched. Infinity by default.
	 * @example
	 * // A cast from where the hero stands, or one step off it: no walk across the map priced.
	 * const output = raze.Predict(enemy, { ApproachSearchRange: hero.HullRadius })
	 */
	readonly ApproachSearchRange?: number
	/**
	 * Milliseconds of grid searches this tick past which a walk into range is the straight line
	 * (`ICastTimelineOptions.searchBudget`); Infinity by default.
	 */
	readonly SearchBudget?: number
	/**
	 * Where a circle that activates after a delay is centred on a target walking on (`CircleLead`);
	 * `Dodge` by default.
	 */
	readonly CircleLead?: ECircleLead
	/**
	 * With `CircleLead` at `Share`, how far a circle that activates after a delay is centred from
	 * the target toward the end of its course: 0 on the target, 1 at the end; 0.5 by default.
	 */
	readonly CircleShare?: number
	/**
	 * Seconds a target walks on after such a circle is laid before it walks out of it, against
	 * which `Dodge` places it; `PredictionTuning.DodgeReaction` by default.
	 */
	readonly DodgeReaction?: number
	/**
	 * Count the target as hit while it is immune to debuffs if the effect still gets to it
	 * (`IPredictionHooks.ReachesThroughDebuffImmunityAt`): its debuff does not take, its damage
	 * lands. For a cast the caller lets go into a BKB. Only the target counts so, not the units
	 * around it; off by default.
	 * @example
	 * // Lay the area into the enemy's BKB for its damage
	 * const output = ability.Predict(enemy, { ThroughDebuffImmunity: true })
	 */
	readonly ThroughDebuffImmunity?: boolean
	/**
	 * Units a later cast of the caller's pushes the target on, straight away from the caster: a wall
	 * raised by the caster's facing is laid along that way, to hold the target through the push. 0 by
	 * default.
	 * @example
	 * // The blast after the wall rolls the enemy along it
	 * const output = iceWall.Predict(enemy, { PushedOn: blast.KnockbackDistance })
	 */
	readonly PushedOn?: number
}
/**
 * The hooks the core calls back on the ability while it predicts; `Ability` implements them
 * with defaults and a class overrides the ones its effect needs.
 */
interface IPredictionHooks {
	/** How a cast at `target` plays out; the ability's `GetCastTimeline` with the prediction's options. */
	Timeline(target: IPredictionTarget | Vector3, out: CastTimeline, options?: ICastTimelineOptions): CastTimeline
	/** Whether the effect landing at the game time `time` affects `target`. */
	CanHitAt(target: IPredictionTarget, time: number): boolean
	/**
	 * Whether the effect landing at the game time `time` gets to `target` in a debuff immunity,
	 * though its debuff does not take; read with `IPredictOptions.ThroughDebuffImmunity` only.
	 */
	ReachesThroughDebuffImmunityAt(target: IPredictionTarget, time: number): boolean
	/**
	 * Seconds the effect needs from `from` to `to`, a unit of hull `hull` there; the projectile
	 * flight by default, the way of a wave out of its caster to the unit's edge.
	 */
	GetTravelTime(from: Vector3, to: Vector3, hull?: number): number
	/** The shape the placement in `output` covers over time. */
	GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	/** Where the effect really lands for the placement in `output`; the hit position itself by default. */
	GetHitPosition(output: PredictionOutput): Vector3
}
/** The profile the core snapshots from an ability at the start of a prediction. */
interface IPredictionProfile extends IPredictionHooks {
	/** The unit the ability belongs to; `undefined` for none. */
	readonly Owner: Nullable<IPredictionTarget>
	/** The shape a prediction places and scores for the ability. */
	readonly SkillShotType: ESkillShotType
	/** Half the width of a line and the start of a cone, the radius of a circle or an area. */
	readonly Radius: number
	/** Half the width a cone ends at; read for cones only, the larger of it and `Radius` taken. */
	readonly EndRadius: number
	/**
	 * How far the effect runs from its source: a line, an arc or a cone at least this far, a vector
	 * cast this far from its cast point.
	 */
	readonly Range: number
	/** How far from its source the cast may be placed; 0 or `Infinity` for no limit. */
	readonly CastRange: number
	/** Units a second the effect travels from its source; 0 for one that lands whole at once. */
	readonly Speed: number
	/** Seconds from the end of the cast point until the effect activates. */
	readonly ActivationDelay: number
	/** What a projectile of the ability stops at on its way; `None` when it stops at nothing. */
	readonly CollisionFlags: CollisionFlag
	/** Whose units its projectile stops at, from its caster's side; `None` for no unit's. */
	readonly CollisionTeam: CollisionTeam
	/**
	 * Whether the ability's behavior has `flag`: what it is cast at, as
	 * `PredictionInput.TargetsUnit` and its kin read it.
	 */
	HasBehavior(flag: DOTA_ABILITY_BEHAVIOR): boolean
	/**
	 * Whether the ability's target flags have `flag`; with `DOTA_UNIT_TARGET_FLAG_NOT_ANCIENTS` its
	 * projectile passes ancient creeps.
	 */
	HasTargetFlags(flag: DOTA_UNIT_TARGET_FLAGS): boolean
}
/**
 * Everything one prediction reads: the caster, the target, the candidates around, the profile
 * of the ability at this moment and the script's options. Built by `FromAbility`; a strategy
 * or a `ModifyInput` hook changes it before the core runs.
 */
declare class PredictionInput {
	/**
	 * The unit that casts, the ability's owner: the cast's source unless `SourcePosition` is set,
	 * and the side `CollisionTeam` is reckoned from. Never counted as covered or in the way; in
	 * `PredictionOutput.Collisions` it stands for a rune or a tree in the way.
	 */
	public Caster: IPredictionTarget
	/**
	 * The ability, which the core asks for the cast's timeline, hit check, travel time, shape and
	 * hit position.
	 */
	public Hooks: IPredictionHooks
	/** The unit aimed at; `undefined` for a point cast or a search over the candidates. */
	public Target: Nullable<IPredictionTarget>
	/** The point aimed at when no unit is; the target's position otherwise. */
	public readonly TargetPosition: Vector3
	/** Units the shape may cover besides the target. */
	public Candidates: readonly IPredictionTarget[]
	/** Units a projectile may hit on the way, whether or not the ability could target them. */
	public Obstacles: readonly IPredictionTarget[]
	/** Runes on the map, which a projectile that catches them (`CollisionFlag.Runes`) stops at on the way. */
	public Runes: readonly IPickup[]
	/**
	 * What the placement aims for (`IPredictOptions.Goal`), `Target` when not given; `MostTargets`
	 * moves a circle onto the group of candidates it can enclose with the target.
	 */
	public Goal: EPredictionGoal
	/** `IPredictOptions.MinTargets`, 1 when not given. */
	public MinTargets: number
	/** `IPredictOptions.MinHitChance`, `Medium` when not given. */
	public MinHitChance: EHitChance
	/**
	 * Whether a line prediction also fills `PredictionOutput.BlinkLinePosition`: the spot short of
	 * the target, toward the source, by `Radius` and both hulls. Off by default.
	 */
	public UseBlink: boolean
	/** Units added to `CastRange` where the core keeps the cast within range; 0 by default. */
	public ExtraRangeFromCaster: number
	/**
	 * Seconds before the effect besides the cast's own (`IPredictOptions.Delay`): they push back
	 * `HitTime`, when the shape appears and when a projectile sets off. 0 by default.
	 */
	public Delay: number
	/** Where a circle that activates after a delay is centred on a target walking on. */
	public CircleLead: ECircleLead
	/** Of the way from the target to the end of its course, the share `Share` centres the circle at. */
	public CircleShare: number
	/** Seconds the target walks on after the circle is laid; the tuning's when none is given. */
	public DodgeReaction: Nullable<number>
	/**
	 * Whether the target counts as hit in a debuff immunity the effect still gets to
	 * (`IPredictOptions.ThroughDebuffImmunity`). Off by default.
	 */
	public ThroughDebuffImmunity: boolean
	/** Units a later cast pushes the target on, away from the caster (`IPredictOptions.PushedOn`). */
	public PushedOn: number
	/**
	 * Where the cast starts when not from the caster (`IPredictOptions.SourcePosition`); invalid
	 * when not given, and `Source` then reads the caster's position.
	 */
	public readonly SourcePosition: Vector3
	/**
	 * The shape the core places and scores: `AreaOfEffect` is taken around the source, `None` with
	 * `TargetsUnit` as a cast at a unit; `Line`, `Cone`, `Arc` and `Vector` travel, keep their
	 * direction when cut to range and can be stopped on the way.
	 */
	public SkillShotType: ESkillShotType
	/** Half the width of a line and the start of a cone, the radius of a circle or an area. */
	public Radius: number
	/** Half the width a cone ends at; read for cones only, the larger of it and `Radius` taken. */
	public EndRadius: number
	/**
	 * How far the effect runs from the source: a line, an arc or a cone at least this far, a vector
	 * cast this far from its cast point.
	 */
	public Range: number
	/**
	 * How far from the source the cast may be placed, `ExtraRangeFromCaster` added; no limit when
	 * that comes to 0 or `Infinity`. A travelling shape keeps its direction, a circle is pulled
	 * back by up to its radius.
	 */
	public CastRange: number
	/** Units a second the effect travels from the source; 0 for one that lands whole at once. */
	public Speed: number
	/** The ability's `ActivationDelay`: seconds from the end of the cast point to the effect. */
	public ActivationDelay: number
	/**
	 * What a travelling shape stops at on its way: any unit, heroes, creeps, a rune in sight, a
	 * tree. Units count only on the side `CollisionTeam` names, buildings and phantoms never.
	 */
	public CollisionFlags: CollisionFlag
	/**
	 * Whose units stop a travelling shape, from the caster's side: `Enemy`, `Ally` or `All`;
	 * `None` lets every unit through.
	 */
	public CollisionTeam: CollisionTeam
	/** Whether the ability does not affect ancient creeps, so its projectile flies through them. */
	public PassesAncients: boolean
	/**
	 * Whether the ability is cast at a unit (`DOTA_ABILITY_BEHAVIOR_UNIT_TARGET`). Without a shape
	 * the core predicts a cast at the target, or at the nearest candidate it can hit when none is
	 * given.
	 */
	public TargetsUnit: boolean
	/**
	 * Whether the ability's behavior has `DOTA_ABILITY_BEHAVIOR_POINT`,
	 * `DOTA_ABILITY_BEHAVIOR_DIRECTIONAL` or `DOTA_ABILITY_BEHAVIOR_OPTIONAL_UNIT_TARGET`.
	 */
	public TargetsPoint: boolean
	/** Whether the ability is cast at nothing (`DOTA_ABILITY_BEHAVIOR_NO_TARGET`). */
	public TargetsNothing: boolean
	/** Whether the ability is vector-targeted (`DOTA_ABILITY_BEHAVIOR_VECTOR_TARGETING`). */
	public TargetsVector: boolean
	/** The timeline of the cast at the target, filled by the core per placement. */
	public readonly Timeline: CastTimeline
	/**
	 * How the timeline is reckoned: whether the cast's order goes now (`IPredictOptions.Now`), as an
	 * escape's (`Escape`), whether the caster walks into range (`Approach`), and how far and how long
	 * that walk is searched for (`ApproachSearchRange`, `SearchBudget`).
	 */
	public readonly TimelineOptions: {
		now: boolean
		escape: boolean
		waitForCast: boolean
		approach: boolean
		approachSearchRange: number
		searchBudget: number
	}
	/**
	 * Reads the ability's profile of this moment and the script's options into `out`. The
	 * candidates default to what the ability can target within reach.
	 */
	public static FromAbility(ability: IPredictionProfile, caster: IPredictionTarget, target: Nullable<IPredictionTarget | Vector3>, candidates: readonly IPredictionTarget[], obstacles: readonly IPredictionTarget[], options: IPredictOptions, out?: PredictionInput): PredictionInput
	/** Where the cast starts from: the source position when given, the caster otherwise. */
	public get Source(): Vector3
	/**
	 * Whether the effect landing at the game time `time` counts as hitting `unit`: it affects it
	 * (`IPredictionHooks.CanHitAt`), or it is the target and gets to it in a debuff immunity
	 * with `ThroughDebuffImmunity` on. Every hit check of the core and its strategies goes here.
	 */
	public HitsAt(unit: IPredictionTarget, time: number): boolean
}
