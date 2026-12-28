// AUTO-GENERATED - do not edit.
/**
 * Skewer: in the server's handler of the cast, Magnus charges at `skewer_speed` toward the point
 * cast at, as far as it or his cast range, whichever is nearer; a projectile `skewer_radius` wide
 * goes from where he stood along the same way at the same pace, and each enemy it touches is
 * carried with him to where the charge ends (`EndFrom`, `Takes`) - one behind him only within a
 * tick's travel short of its width: its first look is a tick on. Its damage comes as the charge ends.
 */
declare class magnataur_skewer extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseCastRangeForLevel(level: number): number
	/** Its projectile takes the first step of its way as the charge begins, Magnus a tick on. */
	public get ChargeLead(): number
	/** Its cast moves its caster: Magnus charges to the point. */
	public get MovesCaster(): boolean
	/**
	 * The rush cast from `from` at `toward`, starting at `landsAt`: `skewer_speed` fast toward the
	 * point, `range` that way at most (`EndFrom`), in whole ticks - up to one's way short of it.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** A unit it carries is stunned till the charge ends. */
	public get HitUnitState(): bigint
	/** None on a unit the charge carries already: its stun is on it. */
	public StatesOnAt(target: Unit, time: number): bigint
	/**
	 * At a hero: `skewer_damage` and `damage_distance_pct` percent of the way it is carried, in a
	 * charge under way from where the charge touches it to `CarriedAhead` before its end, before
	 * one in a charge cast at where it stands. None at a creep.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * Damage comes as the charge ends, whenever it touches `target`: one yet to start, where
	 * `target` stands, a unit's width past the touch. A unit it carries already takes it then and no
	 * more.
	 */
	public DamageUntil(target: Unit, seconds: number, landsAt?: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, health?: number, from?: Vector3, hits?: DamageHits, hop?: number): number
	/**
	 * Where a charge from `from` cast at `toward` ends, into `out`: at `toward`, or `CastRange`
	 * along the way to it, whichever is nearer.
	 * @example
	 * const end = skewer.EndFrom(hero.Position, ally.Position)
	 */
	public EndFrom(from: Vector3, toward: Vector3, out?: Vector3): Vector3
	/**
	 * Whether a charge from `from` ending at `end` takes a unit at `position` of hull `hull`: its
	 * projectile, `AOERadius` wide, touches the unit's hull, not its origin, on the way from where
	 * it is a tick after it leaves Magnus, its first look, to the end. A Sniper about 125 behind
	 * him is still taken and one 145 behind is not, nor is what Reverse Polarity set 150 before
	 * him when the charge goes back the other way.
	 * @example
	 * const end = skewer.EndFrom(hero.Position, ally.Position)
	 * const carried = skewer.Takes(hero.Position, end, enemy.Position, enemy.HullRadius)
	 */
	public Takes(from: Vector3, end: Vector3, position: Vector3, hull: number): boolean
}
