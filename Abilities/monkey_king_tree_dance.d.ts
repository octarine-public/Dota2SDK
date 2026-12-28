// AUTO-GENERATED - do not edit.
declare class monkey_king_tree_dance extends Ability {
	/**
	 * What the game adds to `leap_speed` for a leap of the whole `ground_jump_distance`, and in
	 * proportion for a shorter one. The server's own number: the ability's data has none.
	 */
	public static readonly LeapSpeedGain = 400
	/**
	 * The farthest from his tree a drop to the ground lands: the hop goes to the point ordered, cut
	 * to this length. The server's own number: the ability's data has none.
	 */
	public static readonly DropReach = 225
	/**
	 * Where Monkey King's latest leap began, read off his jump trail particle, which the game
	 * sends through the fog as well; invalid before the first.
	 */
	public readonly StartPosition: Vector3
	/**
	 * The tree he leaps at or sits on, once the SDK is certain of it: the only one the leap's time
	 * and, where he is seen, his facing leave, the one he is seen perched on, or the one his Primal
	 * Spring channel starts from. `undefined` until then, from each new leap on, while he is dead,
	 * when the tree falls and once he is seen on the ground.
	 */
	public TargetTree: Nullable<Tree | TempTree>
	/**
	 * The trees his latest leap at a tree (`IsJumpingToTree`) may go to, or has gone to: those in
	 * reach as it begins, fewer each tick of the flight as the nearer ones are passed, and those
	 * its whole time fits once it lands. One tree where the SDK is certain (`TargetTree`); empty
	 * with no such leap, and whenever `TargetTree` is reset.
	 */
	public readonly CandidateTrees: (Tree | TempTree)[]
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
	 * Whether his latest leap is at a tree, from the ground or from another tree, rather than a
	 * drop to the ground or a Primal Spring: told by the ring the game draws where the leap begins,
	 * so in the fog as well.
	 */
	public IsJumpingToTree: boolean
	/**
	 * Whether his latest leap is a drop off his tree to the ground, which lands within a short hop
	 * of that tree (`StartPosition` is his perch on it).
	 */
	public IsDroppingToGround: boolean
	/** Tree Dance's `spring_leap_speed` at its level. */
	public get SpringSpeed(): number
	/**
	 * How far from the middle of his tree he may sit: the leap ends in the tick its time runs out,
	 * within one tick's flight of the tree.
	 */
	public get PerchReach(): number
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
	/**
	 * Seconds a leap at a tree `distance` away takes, as the game reckons it when the leap begins:
	 * at `leap_speed` and the share of `LeapSpeedGain` the distance takes of `ground_jump_distance`.
	 * @example
	 * const flight = dance.LeapTime(dance.StartPosition.Distance2D(tree.Position))
	 * const landsAt = dance.StartedJumpingTime + flight
	 */
	public LeapTime(distance: number): number
	/**
	 * The standing tree he sits on when he is at `position`: the one nearest it within
	 * `PerchReach`, a map tree or a temporary one. None when no tree is that near, as for a point
	 * on the ground.
	 */
	public PerchAt(position: Vector3): Nullable<Tree | TempTree>
	/** The living tree within its cast range nearest `toward`, the trees in reach read once a tick. */
	public TreeToward(toward: Vector3): Nullable<Tree | TempTree>
	/** That of his longest leap, the fastest there is (`LeapTime`). */
	public get RideSpeed(): number
	/** His leap onto the tree nearest `toward` (`TreeToward`), `LeapTime` long; none with none. */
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
