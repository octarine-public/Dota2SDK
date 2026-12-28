// AUTO-GENERATED - do not edit.
/**
 * Ball Lightning: Storm Spirit travels `ball_lightning_move_speed` fast to the point, as far as the
 * mana left after the cast pays for (`GetBaseCastRangeForLevel`): the game knows no cast range of
 * it, every `TravelStep` of the way costs `TravelCostPerStep`. He is invulnerable in the ball, from
 * the cast going off till he lands: a blink and a guard of his own, as long as the way cast
 * (`StatesSpotOf`, `GuardDuration`).
 */
declare class storm_spirit_ball_lightning extends Ability {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/** The length of the way each `TravelCostPerStep` pays for - the 100 the key values count per. */
	public static readonly TravelStep = 100
	/** Seconds of flight a cast for its invulnerability alone takes (`StatesSpotOf`). */
	public static readonly GuardFlight = 0.4
	/** Storm Spirit is invulnerable in the ball. */
	public get AppliesUnitState(): bigint
	/** The invulnerability is Storm Spirit's own on his way. */
	public get StatesOnCaster(): boolean
	/** Each `TravelStep` of the way costs mana (`TravelCostPerStep`). */
	public get PaysForWay(): boolean
	/** The ball ends where it was cast, wherever he is set down meanwhile. */
	public get KeepsCourse(): boolean
	/**
	 * Cast for its invulnerability, it goes the way he faces with no turn before it: `GuardFlight`
	 * of flight far, or as far as the mana pays for; none with no mana for a step.
	 */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/** He is invulnerable for the flight of a cast for it (`StatesSpotOf`, `FlownOf`). */
	public GuardDuration(_target: Unit): number
	/**
	 * The least the ball flies of `length` cast: it goes by whole frames and stops short of the
	 * point, up to a frame's flight - cast 230 away at 2300 it sets him down 154 away, cast 997
	 * away 920 or 997.
	 */
	public FlownOf(length: number): number
	/**
	 * `AbilityDamage` for each `TravelStep` of the way Storm Spirit has come when the ball touches
	 * `target`: to `ball_lightning_aoe` and the target's hull from it, a frame's flight short, on top
	 * of the way he has come in the ball already.
	 */
	public GetRawDamage(target: Unit): number
	public GetBaseCastRangeForLevel(level: number): number
	/**
	 * How far the ball travels on `mana` past its cast: a `TravelStep` for each `TravelCostPerStep`
	 * it pays, as many as it pays at least once.
	 */
	public ReachWith(mana: number, level?: number): number
	/** The mana `distance` of travel costs past the cast. */
	public TravelCost(distance: number, level?: number): number
	/**
	 * The mana each `TravelStep` of the way costs: `ball_lightning_travel_cost_base` and
	 * `ball_lightning_travel_cost_percent` of the caster's maximum mana.
	 */
	public TravelCostPerStep(level?: number): number
	/**
	 * Mana each `TravelStep` of the way costs before the share of maximum mana, at `level`:
	 * `ball_lightning_travel_cost_base`.
	 */
	public BaseTravelCost(level?: number): number
	/**
	 * Percent of the caster's maximum mana each `TravelStep` of the way costs on top of
	 * `BaseTravelCost`, at `level`: `ball_lightning_travel_cost_percent`.
	 */
	public PercentTravelCost(level?: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * As far as the mana pays for, no cast range bonus with it: the game knows no cast range of the
	 * ball.
	 */
	public get CastRange(): number
	public IsBlink(): boolean
	/**
	 * Whether Storm Spirit travels in the ball now (`modifier_storm_spirit_ball_lightning`): the
	 * game shows no motion of it to the prediction: `Unit.Prediction.MotionUntil` stays at now
	 * through the flight.
	 */
	public get InFlight(): boolean
	/**
	 * The travel cast from `from` at `toward`, starting at `landsAt`: as far that way as the mana
	 * pays for at most, a frame's flight short of it (`FlownOf`).
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
