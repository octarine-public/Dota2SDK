// AUTO-GENERATED - do not edit.
/**
 * Fallen Sky: its bearer turns into a meteor that lands `land_time` later at the point, stunning,
 * hurting and burning the enemies there; the fall shows its particle at the point as it begins.
 * Till it lands its bearer is out of the game: a guard of his own (`GuardUnitState`).
 */
declare class item_fallen_sky extends Item implements INuke {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	/** The dodge comes first, the state after it. */
	public get DodgesFirst(): boolean
	public IsNuke(): this is INuke
	/** Its impact and burn are magical: the data names no type. */
	public DamageTypeOf(): DAMAGE_TYPES
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(_level: number): number
	public GetRawDamage(target: Unit): number
	public get AppliesUnitState(): bigint
	/** The stun is the enemies' it lands on, though the guard is its bearer's own (`StatesOnCaster`). */
	public get HitUnitState(): bigint
	/** While he falls he is out of the game: what lands then misses him. */
	public get GuardUnitState(): bigint
	public get StatesOnCaster(): boolean
	/** He is up as it is cast, the meteor down `ActivationDelay` later. */
	public get StateDelay(): number
	/** He falls for `land_time`. */
	public GuardDuration(_target: Unit): number
	public GetBaseActivationDelayForLevel(level: number): number
	/** An enemy hero's damage puts it on a cooldown of `blink_damage_cooldown`. */
	public get HurtCooldown(): number
	/** Its cast moves its bearer: up into the sky and down at the point. */
	public get MovesCaster(): boolean
	/**
	 * The fall cast from `from` at `toward`, begun `land_time` before it lands at `landsAt`: its
	 * bearer comes down at the point, or at its cast range that way when the point lies further.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/**
	 * The units it lands on burn `burn_dps_units` a second each `burn_interval` for
	 * `burn_duration`, the first a tick after it lands, the last as it ends - a building
	 * `burn_dps_buildings` (`TickBonus`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public TickBonus(target: Unit): number
	/** A strong dispel takes off its stun, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
