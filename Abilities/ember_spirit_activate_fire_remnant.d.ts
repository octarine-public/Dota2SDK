// AUTO-GENERATED - do not edit.
/**
 * Activate Fire Remnant: Ember Spirit dashes to his remnant nearest the point cast at, through
 * every remnant lying by it, each blasting as he passes: remnants sent together go off on one
 * activation (`RemnantNear`, `RemnantsNear`). He is invulnerable on his way, from the cast going off
 * till he stands by the remnant, dashing at `speed`: a guard and a blink to a remnant lying
 * (`MovesTo`, `MotionOn`). An enemy he dashes by takes the blast then, once for each remnant he
 * goes to (`PassRadius`).
 */
declare class ember_spirit_activate_fire_remnant extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * A remnant's blast; what an enemy's dash seen coming deals at the highest roll is that of each
	 * remnant of his by `target`, one at least: he deals it to those he dashes by as well.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * How near Ember dashes by an enemy to strike it, half the blast's radius. The server's own share:
	 * the ability's data has none.
	 */
	public get PassRadius(): number
	/** Units a second he dashes at to a remnant `distance` away. */
	public DashSpeed(distance: number): number
	/** Seconds he dashes to a remnant `distance` away. */
	public FlightTo(distance: number, _hull?: number): number
	/** A remnant any farther he gets to sooner. */
	public get SlowestFrom(): number
	/**
	 * Seconds into a dash from `from` to a remnant at `to` it strikes `victim`, standing where it is:
	 * as he comes by it (`PassRadius`), or as the remnant blasts; `Infinity` for neither.
	 * @example
	 * const struck = activate.StrikesAfter(ember.Position, remnant.Position, hero)
	 */
	public StrikesAfter(from: Vector3, to: Vector3, victim: Unit): number
	/**
	 * A cast takes him to every remnant of his, the farther from the point cast at the sooner: last to
	 * the one lying nearest the way he faces. None with no remnant.
	 */
	public GetCastShapeTimeline(caster: Unit, start: number): Nullable<IShapeTimeline>
	public GetBaseSpeedForLevel(level: number): number
	public get CastRange(): number
	/** It takes Ember to a remnant of his (`MovesTo`). */
	public get MovesCaster(): boolean
	/** Ember dashes invulnerable. */
	public get AppliesUnitState(): bigint
	/** The invulnerability is Ember's own on his dash. */
	public get StatesOnCaster(): boolean
	/** The dash ends at the remnant, wherever he is set down meanwhile. */
	public get KeepsCourse(): boolean
	/** Cast for its invulnerability, it goes at his remnant lying nearest him; none with none. */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/** He is invulnerable for his dash to his remnant lying nearest `target`, him. */
	public GuardDuration(target: Unit): number
	/** It takes him to a remnant of his (`MovesTo`). */
	public get NeedsAnchor(): boolean
	/** The spots of his remnants lying, each a cast there dashes him to. */
	public MovesTo(caster: Unit): Nullable<readonly Vector3[]>
	/** His dash to his remnant lying nearest `toward`; none with none. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/**
	 * His remnant lying nearest `position` within `radius` of it, or none: what a cast at
	 * `position` dashes to.
	 * @example
	 * const remnant = activate.RemnantNear(enemy.Position, activate.AOERadius)
	 * if (remnant !== undefined) {
	 * 	activate.UseAbility(remnant.Position)
	 * }
	 */
	public RemnantNear(position: Vector3, radius: number): Nullable<Unit>
	/**
	 * How many of his remnants lie within `radius` of `position`: what one activation there blows up.
	 * @example
	 * const blasts = activate.RemnantsNear(enemy.Position, activate.AOERadius)
	 */
	public RemnantsNear(position: Vector3, radius: number): number
}
