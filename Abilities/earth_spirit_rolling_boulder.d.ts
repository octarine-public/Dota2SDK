// AUTO-GENERATED - do not edit.
/**
 * Rolling Boulder: after `delay` Earth Spirit rolls the way to the click, `distance` far at
 * `speed`, stopping at the first enemy hero he meets and stunning it. A Stone Remnant on his way
 * speeds the roll up to `RockSpeed` and sends it `RockReach` far - one that Geomagnetic Grip pulls
 * to him meets him on its way (`RemnantOnWay`, `TimeTo`). Rolling he is invulnerable, not in the
 * delay before it.
 */
declare class earth_spirit_rolling_boulder extends Ability {
	/** The stun, `rock_bonus_duration` longer for a unit he meets past a remnant. */
	public GetAppliedDuration(target: Unit): number
	public GetRawDamage(target: Unit): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	public get CollisionTeam(): CollisionTeam
	public get CollisionFlags(): CollisionFlag
	public get AppliesUnitState(): bigint
	public get CastRange(): number
	/**
	 * Whether Earth Spirit rolls now - from the cast to the end of the roll: what else he casts
	 * meanwhile waits for it.
	 */
	public get IsRolling(): boolean
	public GetBaseCastRangeForLevel(level: number): number
	/** He stands for `delay` before the roll. */
	public get ChargeDelay(): number
	/**
	 * How far the roll under way goes: `RockReach` with a remnant on the way he faces, or once it
	 * sped up on one; its distance without.
	 */
	public get ChargeRange(): number
	/** How fast the roll goes once it ran into a remnant: `rock_speed`. */
	public get RockSpeed(): number
	/**
	 * How far the roll goes through a remnant on its way: its distance `rock_distance_multiplier`
	 * times.
	 */
	public get RockReach(): number
	/** Game time the roll of the cast under way sets off, `delay` after it; `Infinity` with none. */
	public get SetsOffAt(): number
	/**
	 * The remnant a roll cast now toward `to` runs into, or none: the nearest along its way within
	 * the roll's radius of it - one standing, met within the roll's own distance, or one
	 * Geomagnetic Grip pulls to Earth Spirit, which comes to meet the roll.
	 * @example
	 * const remnant = roll.RemnantOnWay(enemy.Position)
	 * const reach = remnant === undefined ? roll.CastRange : roll.RockReach
	 */
	public RemnantOnWay(to: Vector3): Nullable<EarthSpiritStone>
	/**
	 * Seconds from a cast now until the roll toward `to` has gone `distance`: `delay`, then its
	 * speed - `RockSpeed` past `remnant` on its way (`RemnantOnWay`). A pulled remnant meets the
	 * roll on its way to Earth Spirit.
	 */
	public TimeTo(to: Vector3, distance: number, remnant: Nullable<EarthSpiritStone>): number
	/**
	 * Seconds from a cast now until the roll toward `to` has gone `distance`, as Geomagnetic Grip
	 * pulls a remnant from `from` to Earth Spirit in the roll's delay: the roll cast first, the
	 * remnant and the grip in its delay.
	 * @example
	 * const arrives = roll.TimeToPulled(enemy.Position, hero.Distance2D(enemy), enemy.Position)
	 */
	public TimeToPulled(to: Vector3, distance: number, from: Vector3): number
	/** The stun is the unit's he rolls into, though the guard is his own (`StatesOnCaster`). */
	public get HitUnitState(): bigint
	/** Rolling, Earth Spirit is invulnerable. */
	public get GuardUnitState(): bigint
	/** The invulnerability is his own. */
	public get StatesOnCaster(): boolean
	/** Cast for it, he rolls the way he faces, no turn before it. */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/** He is invulnerable for as long as such a roll takes (`StatesSpotOf`). */
	public GuardDuration(target: Unit): number
	/** Its cast moves its caster: he rolls the way it is cast. */
	public get MovesCaster(): boolean
	/**
	 * The roll toward `toward` from the game time `landsAt`, its delay over by then: its whole
	 * distance whatever the point, farther and faster through a remnant on its way (`RemnantOnWay`),
	 * and no farther than the first enemy hero he meets.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
