// AUTO-GENERATED - do not edit.
declare class huskar_life_break extends FlightGuard implements INuke {
	/**
	 * Game time in seconds the latest Life Break charge began, as its
	 * `modifier_huskar_life_break_charge` appeared; 0 before the first. It is not reset when the
	 * charge ends.
	 */
	public StartedChargingTime: number
	/**
	 * The tracking projectile that carries Huskar through the running charge: the one launched from
	 * where he stands the tick it began, with no particle and no source. `undefined` outside a
	 * charge, and when no such projectile was found.
	 */
	public CurrentProjectile: Nullable<TrackingProjectile>
	/** He flies himself, past any dodge. */
	public get Disjointable(): boolean
	public IsNuke(): this is INuke
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** `health_damage` of the target's health as it lands (`HealthOf`). */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** `health_cost_percent` of Huskar's own health, as he lands, magical without what the charge adds. */
	public get SelfDamage(): number
	/**
	 * The tracking projectile launched this tick from where `caster` stands, with no particle and no
	 * source: the one that carries its charge; none when no such is found.
	 */
	public ChargeProjectile(caster: Unit): Nullable<TrackingProjectile>
	/** Huskar flies at `charge_speed`, whatever his move speed. */
	public ChargeSpeedOf(_caster: Unit): number
	/** He strikes as he gets to the unit's hull. */
	public get ChargeContact(): number
	/** The unit the projectile carrying him flies at (`ChargeProjectile`); the modifier is on Huskar himself. */
	public ChargeTargetOf(modifier: Modifier): Nullable<Unit>
	public get AppliesUnitState(): bigint
	/** The taunt is the target's, though the guard is Huskar's own (`StatesOnCaster`). */
	public get HitUnitState(): bigint
	/** Charging, Huskar is immune to debuffs. */
	public get GuardUnitState(): bigint
}
