// AUTO-GENERATED - do not edit.
declare class monkey_king_tree_dance extends Ability {
	/**
	 * Where Monkey King's latest leap began, read off his jump trail particle; invalid before the
	 * first, and once he is seen dropping to the ground (`modifier_monkey_king_arc_to_ground`).
	 */
	public readonly StartPosition: Vector3
	/**
	 * The tree his leap at a tree (`IsJumpingToTree`) goes to, as the SDK makes it out: the one his
	 * facing points at during the leap, else the one its end matches. `undefined` until then, from
	 * each new leap on, while he is dead and once he drops to the ground.
	 */
	public TargetTree: Nullable<Tree | TempTree>
	/** Per candidate tree: the predicted leap position, the tree, and the game time the leap lands (0 while airborne). */
	public PredictedPositionsPerTree: [Vector3, Tree | TempTree, number][]
	/**
	 * Game time in seconds his jump trail particle last changed, which it does as a leap begins; 0
	 * before any.
	 */
	public StartedJumpingTime: number
	/**
	 * Game time in seconds his latest jump trail particle went away, as the leap ended; 0 before
	 * any.
	 */
	public EndedJumpingTime: number
	/** Whether Monkey King is in a leap: his jump trail particle is up. */
	public IsJumping: boolean
	/**
	 * Whether his latest leap is at a tree rather than to the ground, told by his animation as it
	 * began: the leap's cast animation or `ACT_DOTA_MK_TREE_SOAR`. Off once he is seen dropping to
	 * the ground.
	 */
	public IsJumpingToTree: boolean
	/** Tree Dance's `spring_leap_speed` at its level. */
	public get SpringSpeed(): number
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * It takes Monkey King onto a tree: cast at one, he leaps at `leap_speed` and perches on it,
	 * stunned on his way.
	 */
	public get MovesCaster(): boolean
	/** He perches on the tree he leaps at. */
	public get MovesOntoTrees(): boolean
	/** It goes at a tree (`TreeToward`), at no unit. */
	public MovesOnto(_caster: Unit): Nullable<readonly Unit[]>
	/** The living tree within its cast range nearest `toward`, the trees in reach read once a tick. */
	public TreeToward(toward: Vector3): Nullable<Tree | TempTree>
	/** His leap at `leap_speed` onto the tree nearest `toward` (`TreeToward`); none with none. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/**
	 * The living tree within the leap's cast range of Monkey King nearest `position`, no farther
	 * than `reach` from it: the perch a Primal Spring at `position` goes from, `reach` the spring's
	 * range. None without one; map trees and temporary ones, a Sprout's among them, alike.
	 * @example
	 * const perch = dance.TreeNear(enemy.Position, spring.CastRange)
	 */
	public TreeNear(position: Vector3, reach: number): Nullable<Tree | TempTree>
}
