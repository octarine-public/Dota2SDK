// AUTO-GENERATED - do not edit.
declare class phoenix_icarus_dive extends Ability {
	/** `hp_cost_perc` percent of its owner's health, on top. */
	public get SilentHealthCost(): number
	public get SkillShotType(): ESkillShotType
	/** Units per second along the dive line: the line there and back over the dive's duration. */
	public get Speed(): number
	/** Seconds the loop takes, out and back. */
	public get Duration(): number
	/** How wide the loop is, side to side. */
	public get Width(): number
	/**
	 * Where Phoenix is `elapsed` seconds into a dive from `from` cast at `aim`, into `out`. The
	 * loop runs out on the left of the cast direction, half its `Width` aside at a quarter of the
	 * duration, reaches its far end `CastRange` off at half of it and comes back on the right.
	 * @example
	 * const there = dive.PointAt(hero.Position, castPoint, 0.5, new Vector3())
	 */
	public PointAt(from: Vector3, aim: Vector3, elapsed: number, out: Vector3): Vector3
	/**
	 * Where to cast a dive from `from` for its outbound half to run through `to`, into `out`; the
	 * seconds into the dive it passes there. Farther than the loop reaches: at `to`, the far end in
	 * its way, the seconds to that end.
	 * @example
	 * const passes = dive.AimThrough(hero.Position, enemy.Position, castPoint)
	 */
	public AimThrough(from: Vector3, to: Vector3, out: Vector3): number
	public get PredictionStrategy(): IPredictionStrategy
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetTravelTime(from: Vector3, to: Vector3): number
	/**
	 * The burn the dive lays on a unit it touches, once: `damage_per_second` a second over each
	 * `burn_tick_interval` for `burn_duration`, the first a tick after it, none as it ends - only
	 * at a unit its arc touches (`TickChance`), from then (`ReachesAfter`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public TickChance(target: Unit, _tick: number): number
	public ReachesAfter(target: Unit): number
	/** Seconds until the outbound arc aimed through the target first touches its hull, or Infinity if out of reach. */
	public TouchesAt(target: Unit): number
	/** Phoenix dives out along the loop, and back unless stopped. */
	public get MovesCaster(): boolean
	/**
	 * Its way out by a dive aimed at `toward`, starting at `landsAt`: along the loop to as far off as
	 * `toward` is, its far end at most (`PointAt`). It dives on past there, and back.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
