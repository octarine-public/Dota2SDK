// AUTO-GENERATED - do not edit.
declare class muerta_dead_shot extends Ability implements INuke {
	public get ProjectileAttachment(): string
	public get AbilityImmunityType(): SPELL_IMMUNITY_TYPES
	/** Radius of the ricocheting shot as it sets off, in units: `ricochet_radius_start`. */
	public get RicochetRadiusStart(): number
	/**
	 * Units a second the ricocheting shot's radius grows by:
	 * `ricochet_radius_expansion_per_second`; 0 without Aghanim's Scepter.
	 */
	public get RicochetExpandPerSecond(): number
	/**
	 * Radius of the ricocheting shot now, for one that set off at the game time `createTime` and
	 * grows for `bulletTime` seconds at most.
	 */
	public GetEndRadius(createTime: number, bulletTime: number): number
	/**
	 * Radius of the ricocheting shot `lifetime` seconds after it sets off: `RicochetRadiusStart`,
	 * plus `RicochetExpandPerSecond` for each second.
	 */
	public GetEndRadiusByTime(lifetime: number): number
	/**
	 * Radius of the ricocheting shot as it reaches `end` from `start` at `bulletSpeed` units a
	 * second, its `Speed` by default.
	 */
	public GetEndRadiusByPoints(start: Vector3, end: Vector3, bulletSpeed?: number): number
	/**
	 * How far the ricochet off a unit or a tree at `start` carries the shot at least: as far as the
	 * shot flew from Muerta to it, though the data's `ricochet_distance_multiplier` gives more.
	 */
	public RicochetReach(start: Vector3): number
	/**
	 * The living tree within the shot's cast range of Muerta nearest `position` whose ricochet
	 * reaches it (`RicochetReach`) - map trees and temporary ones alike; none without one.
	 * @example
	 * const tree = shot.RicochetTree(enemy.Position)
	 */
	public RicochetTree(position: Vector3): Nullable<Tree | TempTree>
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
