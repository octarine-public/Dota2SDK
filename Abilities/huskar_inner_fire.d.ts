// AUTO-GENERATED - do not edit.
/**
 * Inner Fire: enemies within `radius` of Huskar are hurt, silenced and pushed away from him, to
 * `knockback_distance` from him, by `min_knockback_distance` at least.
 */
declare class huskar_inner_fire extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseManaCostForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** It pushes those it hits. */
	public get MovesTarget(): boolean
	/**
	 * Seconds the push of `target`, where it stands now, lasts: `knockback_duration` by the share of
	 * `knockback_distance` it goes, `min_knockback_duration` of it at least.
	 */
	public MovesTargetFor(target: Unit): number
	/**
	 * The push a cast from `from` landing at `landsAt` gives `target`, an enemy: straight away from
	 * `from`, from where it stands by then.
	 * @example
	 * const push = innerFire.MotionOn(enemy, huskar.Position, enemy.Position, landsAt)
	 * const lands = push?.EndPosition
	 */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
}
