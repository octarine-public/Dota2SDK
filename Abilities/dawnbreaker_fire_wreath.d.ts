// AUTO-GENERATED - do not edit.
/**
 * Starbreaker: cast toward a point, Dawnbreaker spins `duration` walking straight ahead at
 * `movement_speed`, through units and not turning, her swipes catching whom she passes within
 * `swipe_radius`; then she smashes `smash_distance_from_hero` ahead, stunning within
 * `smash_radius`. A cast order meanwhile is dropped (`IsWindingUp`). With the Shard a walk order
 * steers her at her speed less `shard_movement_penalty`%, still facing the way she cast it, and the
 * smash comes down that way of her (`SteeredInWindup`, `SteerFor`).
 */
declare class dawnbreaker_fire_wreath extends Ability {
	/** Each swipe is an attack of Dawnbreaker's. */
	public get StrikesAsAttack(): boolean
	public GetBaseCastPointForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * Damage of the spin at `target` where it stands, cast toward it: her attack and
	 * `swipe_damage` for each of its strikes that reach it (`StrikesAt`), at the lowest roll unless
	 * told another.
	 */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/**
	 * How many of the spin's `total_attacks` strikes reach `target` where it stands, cast toward
	 * it: the swipes evenly over `duration` from where she walks then (`SpinSpeed`) within
	 * `swipe_radius`, the last strike the smash `SmashAhead` within `smash_radius` - the unit's hull
	 * counted. Once she spins the smash alone is left to it: her swipes come from the spin itself
	 * (`modifier_dawnbreaker_fire_wreath_caster`).
	 */
	public StrikesAt(target: Unit): number
	public GetBaseRangeForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	/** The smash lands once the spin is through. */
	public GetBaseActivationDelayForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** The stun is the target's, though the guard is Dawnbreaker's own (`StatesOnCaster`). */
	public get HitUnitState(): bigint
	/**
	 * With the Shard she is immune to debuffs while she spins; none without it. Read off the class,
	 * with no owner at hand, it answers for one with the Shard.
	 */
	public get GuardUnitState(): bigint
	/** The immunity is Dawnbreaker's own. */
	public get StatesOnCaster(): boolean
	/** She is immune as she begins to spin, the smash only at its end. */
	public get StateDelay(): number
	/** She is immune as long as she spins: `duration`. */
	public GuardDuration(_target: Unit): number
	/** Cast for the immunity, it goes the way she faces, with no turn before it. */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/**
	 * How far ahead of where Dawnbreaker casts it the smash's centre lands: her walk in the spin
	 * and the smash's distance from her.
	 * @example
	 * const centre = caster.Position.Extend2D(target.Position, wreath.SmashAhead)
	 */
	public get SmashAhead(): number
	/**
	 * How fast she walks in the spin: `movement_speed`; with the Shard her own speed less
	 * `shard_movement_penalty`%, no slower than that.
	 */
	public get SpinSpeed(): number
	/**
	 * Where she walks in her spin, into `out`, for the smash to come down on `at`:
	 * `smash_distance_from_hero` short of it along the way she faces.
	 * @example
	 * if (wreath.IsWindingUp && wreath.SteeredInWindup) {
	 * 	hero.MoveTo(wreath.SteerFor(enemy.Position, spot))
	 * }
	 */
	public SteerFor(at: Vector3, out: Vector3): Vector3
	/** The spin, till the smash. */
	public get WindupTime(): number
	/** With the Shard: a walk order steers her spin, it does not end it. */
	public get SteeredInWindup(): boolean
	/** The radius of the smash, around its centre (`SmashAhead`). */
	public get SmashRadius(): number
	/** Not while her Celestial Hammer is out: the game turns the cast down till it is back. */
	public get CanBeUsable(): boolean
	/** Dawnbreaker spins: a cast ordered meanwhile is dropped, a move is done after the smash. */
	public get IsWindingUp(): boolean
	/** A strong dispel takes off its stun, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
