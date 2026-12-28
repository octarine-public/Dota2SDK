// AUTO-GENERATED - do not edit.
/** Psychic Headband's Psychic Push: the unit it is cast at is pushed `push_length` away from its bearer over `push_duration`. */
declare class item_psychic_headband extends Item {
	public get Range(): number
	/** Seconds the push lasts. */
	public get PushTime(): number
	/** It carries the unit it is cast at. */
	public get MovesTarget(): boolean
	/**
	 * The push a cast at `target` landing at `landsAt` gives it: `push_length` straight away from
	 * `from`, its bearer's spot, over `push_duration`, from where it stands by then.
	 * @example
	 * const push = headband.MotionOn(enemy, hero.Position, enemy.Position, landsAt)
	 * const lands = push?.EndPosition
	 */
	public MotionOn(target: Unit, from: Vector3, _toward: Vector3, landsAt: number): Nullable<Motion>
	/** The push lasts `push_duration`. */
	public MovesTargetFor(_target: Unit): number
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
