// AUTO-GENERATED - do not edit.
/** Tumbler's Toy's Vault: its caster leaps `leap_distance` the way it faces at `leap_speed`. */
declare class item_pogo_stick extends Item {
	/** Its leap goes the way the caster faces. */
	public get MovesAlongFacing(): boolean
	public GetBaseRangeForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * The leap a cast landing at `landsAt` gives its caster `target`: `leap_distance` the way it
	 * faces, at `leap_speed`, from where it stands by then to the nearest ground it can stand on.
	 * @example
	 * const leap = pogo.MotionOn(hero, hero.Position, hero.Position, landsAt)
	 * const lands = leap?.EndPosition
	 */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
	/** The leap `MotionOn` gives `target` facing the way `way`: along it. */
	public MotionAlong(target: Unit, _from: Vector3, way: Vector3, landsAt: number): Nullable<Motion>
}
