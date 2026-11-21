// AUTO-GENERATED - do not edit.
/**
 * Shackleshot: the arrow hits a unit and binds it to a unit of its side or a tree standing behind
 * it for `stun_duration`; with nothing there it holds it `fail_stun_duration`. It looks, as the
 * arrow hits, among the heroes, creeps and couriers of the hit unit's side other than that unit,
 * then the standing trees, within `shackle_distance` of the hit unit's origin, whose way from it
 * is within `shackle_angle` of the arrow's way: from where the caster stood as it flew to where
 * it struck the unit (`Binds`, `AnchorsNear`).
 */
declare class windrunner_shackleshot extends Ability {
	/**
	 * Largest angle, in degrees, between the arrow's way and the way from the struck unit to what
	 * binds it: `shackle_angle`; `Binds` needs less than this.
	 */
	public get ShackleAngle(): number
	/**
	 * How far from the struck unit what binds it may stand, in units: `shackle_distance` (`Binds`,
	 * `AnchorsNear`).
	 */
	public get ShackleDistance(): number
	public GetBaseSpeedForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** The arrow's flight plus the distance it looks for a second target behind the first. */
	public get Range(): number
	/**
	 * Whether an arrow of it from `from` that hits a unit at `first` binds it to what stands at
	 * `second`: within `ShackleDistance` of it, its way from `first` within `ShackleAngle` of the
	 * arrow's way. The server takes the arrow's way from where the caster stood as it flew to
	 * where it struck - on the unit's body, not at its origin: with `strike`, the unit's hull, it
	 * binds wherever within that of `first` the arrow strikes.
	 * @example
	 * const binds = shackle.Binds(hero.Position, enemy.Position, tree.Position, enemy.HullRadius)
	 */
	public Binds(from: Vector3, first: Vector3, second: Vector3, strike?: number): boolean
	/**
	 * What `target`, standing at `position`, may be bound to, into `out`: the living heroes, creeps
	 * and couriers of its side other than itself, neither magic immune nor invulnerable, and the
	 * trees, within `ShackleDistance` of `position`. Which of them binds depends on the arrow's way
	 * (`Binds`).
	 * @example
	 * const anchors = shackle.AnchorsNear(enemy, enemy.Position, [])
	 * const binds = anchors.some(anchor => shackle.Binds(hero.Position, enemy.Position, anchor.Position))
	 */
	public AnchorsNear(target: Unit, position: Vector3, out: Entity[]): Entity[]
}
