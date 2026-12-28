// AUTO-GENERATED - do not edit.
/**
 * Drinking Buddies: Tusk and another unit of his side run at each other - never Tusk himself;
 * the game turns that order down.
 */
declare class tusk_drinking_buddies extends Ability {
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
	/** It pulls Tusk at his buddy. */
	public get MovesCaster(): boolean
	/** It pulls the buddy at Tusk. */
	public get MovesTarget(): boolean
	/** The pull lasts `pull_duration`. */
	public MovesTargetFor(_target: Unit): number
	/**
	 * The pull a cast from `from` at a buddy at `toward` gives either of them at `landsAt`: half the
	 * way to the other, their collisions apart, `max_distance` at most; none within `min_distance`.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** It pulls its target toward its caster. */
	public get PullsTarget(): boolean
}
