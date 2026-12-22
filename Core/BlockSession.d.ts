// AUTO-GENERATED - do not edit.
/** An order a unit was given for a block, as `IBlockMoves.Given` tells it. */
interface IBlockGiven {
	/** Where the unit was sent; for a stop, where it stood. */
	readonly Point: Vector3
	/** `GameState.RawGameTime` it was given at. */
	readonly GivenAt: number
}
/** A move of a unit that was sent, as `IBlockMoves.Sent` tells it. */
interface IBlockSent {
	/** `GameState.RawGameTime` it was given at. */
	readonly GivenAt: number
	/** `GameState.RawGameTime` it was sent at (`ExecuteOrder.SentAt`). */
	readonly SentAt: number
}
/**
 * What the script that gives a block's orders knows of them, for `BlockSession.Moves`: the
 * session times the moves of the blocker in front by it. Read during `BlockSession.Update`, about
 * the tick it is called in.
 * @example
 * session.Moves = {
 * 	MayMove: unit => !waits.has(unit) && GameState.RawGameTime >= nextMoveAt,
 * 	Queued: unit => waits.has(unit),
 * 	Sent: unit => sent.get(unit),
 * 	Given: unit => given.get(unit)
 * }
 */
interface IBlockMoves {
	/**
	 * Whether a move of `unit` may be given in this tick: none of its moves waits in the
	 * humanizer's queue, and the script's own gap between two moves of the unit has passed. The
	 * session sizes the walk of the blocker in front for a gap of `BlockTuning.LegTicks` ticks.
	 */
	MayMove(unit: Unit): boolean
	/** Whether a move of `unit` waits in the humanizer's queue, not yet sent. */
	Queued(unit: Unit): boolean
	/** The last move of `unit` the humanizer sent; none before the first. */
	Sent(unit: Unit): Nullable<IBlockSent>
	/** The last order `unit` was given for the block, a stop among them; none before the first. */
	Given(unit: Unit): Nullable<IBlockGiven>
}
/** What a blocker does for a tick, as `BlockSession.OrderOf` gives it. */
interface BlockOrder {
	/**
	 * Whether it walks to `Point`, stands, or has no place it can reach in time. A `Timed` unit is
	 * also free in a tick before its first move: it has no point yet.
	 */
	Action: EBlockAction
	/**
	 * Whether it is the blocker in front of the target, which holds it by walking ahead of it from
	 * side to side: its orders are worth giving the tick they are read.
	 */
	Front: boolean
	/**
	 * Whether the session times this unit's moves itself: a move is given to it only in a tick
	 * where `Now` is set, whatever `Action` and `Point` say in the others, and it is never stopped.
	 */
	Timed: boolean
	/**
	 * Whether a move is to be given in this tick, to `Point` as it is; the session takes it as
	 * given. Set only for a `Timed` unit, in a tick where `IBlockMoves.MayMove` allowed a move,
	 * and by the first `BlockSession.Update` of a game tick alone: one repeated at the same game
	 * time, as in a pause, clears it. Without `BlockSession.Moves` it is not set for a unit that is
	 * `EBlockAction.Free`.
	 */
	Now: boolean
	/**
	 * Where it walks to (`EBlockAction.Move`), or where it is to stand (`EBlockAction.Hold`). For
	 * a `Timed` unit in a tick without `Now`: where it was last sent.
	 */
	readonly Point: Vector3
}
/**
 * A body block of one target by the units given to it each tick: one gets in front of the target
 * and holds it, the others stand beside that one, or round the target once they are enough to
 * leave it no way out. It gives no orders: the script reads `OrderOf` and gives them.
 * @example
 * session.Update(
 * 	blockers,
 * 	ExecuteOrder.EstimateDispatchDelay(enemy) + GameState.InputLag + GameState.TickInterval
 * )
 * const order = session.OrderOf(blockers[0])
 * if (order !== undefined && (order.Timed ? order.Now : order.Action === EBlockAction.Move)) {
 * 	blockers[0].MoveTo(order.Point)
 * }
 */
interface BlockSession {
	/** The unit being blocked. */
	readonly Target: Unit
	/**
	 * The target's course, a unit vector on the ground: its steps averaged, so the turns it makes
	 * round a blocker in its way leave it where it was.
	 */
	readonly Course: Vector3
	/** Where the target is when an order given now lands (`Update`'s `latency`). */
	readonly Ahead: Vector3
	/** Ticks the target has stood since its last step; 0 while it walks. */
	Still: number
	/** Units a second the target covers, averaged over `BlockTuning.CourseMemory` seconds. */
	Pace: number
	/**
	 * Whether the blockers stand round the target so that it has no way out: it fits between no two
	 * neighbours. All of them stand while it does, however the target pushes about inside.
	 */
	Sealed: boolean
	/**
	 * The point a target that stands is expected to walk away from, such as the hero that fights
	 * it: the blocker in front then waits on the far side of the target from it. None by default:
	 * that blocker waits where the target faces.
	 * @example
	 * session.Away = hero.Position
	 */
	Away: Nullable<Vector3>
	/**
	 * The point a target that stands is expected to walk to, such as its base or where the player
	 * points: the blocker in front then waits on that side of it. It counts ahead of `Away`.
	 * @example
	 * session.Toward = InputManager.CursorOnWorld
	 */
	Toward: Nullable<Vector3>
	/**
	 * What the script knows of the orders it gives the blockers. With it the moves of the blocker
	 * in front (`BlockOrder.Timed`) are timed by what became of each. Without it the session takes
	 * every `BlockOrder.Now` move as given in its tick, sent after the wait `Update`'s `latency`
	 * implies, and the next as allowed `BlockTuning.LegTicks` ticks later; a blocker in front it
	 * leaves `EBlockAction.Free` then gets no `BlockOrder.Now`, and is taken to be given no move.
	 */
	Moves: Nullable<IBlockMoves>
	/**
	 * Reads the target and decides what each of `blockers` does this tick; once a tick, with every
	 * unit that blocks. `latency` is the seconds an order given now takes to land: its wait to be
	 * sent, `GameState.InputLag` and a tick. Before a target that stands (`Idle`) the blocker in
	 * front stands too, where the target faces or is expected to go (`Toward`, `Away`), and
	 * walks once the target steps.
	 */
	Update(blockers: readonly Unit[], latency: number): void
	/**
	 * Ticks between two moves of the blockers that are not in front, all of them together: few
	 * while the one in front holds the target, whose legs each such move delays
	 * (`BlockTuning.SideWeave`).
	 * @example
	 * if (now >= nextSideMoveAt) {
	 * 	blocker.MoveTo(order.Point)
	 * 	nextSideMoveAt = now + session.SideTicks * GameState.TickInterval
	 * }
	 */
	get SideTicks(): number
	/**
	 * Whether the target is taken to stand for a reason of its own, not to wait on a blocker: it
	 * stood when first seen, or has stood longer than a wait lasts. Its first step ends it.
	 */
	get Idle(): boolean
	/** Whether the blocker in front walks its legs before a target it has seen step. */
	get Weaving(): boolean
	/** Whether the blocker in front runs after a target it cannot get ahead of. */
	get Chasing(): boolean
	/** What `blocker` does this tick; none for a unit the last `Update` was not given. */
	OrderOf(blocker: Unit): Nullable<BlockOrder>
}
