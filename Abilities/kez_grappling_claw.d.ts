// AUTO-GENERATED - do not edit.
/**
 * Grappling Claw throws a claw at its target and pulls Kez to it once the claw arrives: the slow
 * lands, and the pull starts, a flight after the cast.
 */
declare class kez_grappling_claw extends Ability {
	/** Kez attacks the unit he lands at. */
	public get StrikesAsAttack(): boolean
	/** The claw flies at `projectile_speed`. */
	public GetBaseSpeedForLevel(level: number): number
	/** The claw pulls Kez to the unit it takes (`MovesOnto`). */
	public get MovesCaster(): boolean
	/**
	 * Kez's pull from `from` to the unit at `toward`: once the claw has flown there, at
	 * `grapple_speed`, stopping `land_distance` short of it.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
	/** Any dispel takes off its slow, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
