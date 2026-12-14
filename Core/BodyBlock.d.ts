// AUTO-GENERATED - do not edit.
/** What the body block reads of a unit that stands in another's way; `Unit` satisfies it. */
interface IBlockBody {
	/** Radius of the unit's hull (`Unit.HullRadius`). */
	readonly HullRadius: number
	/** Room kept around the hull (`Unit.CollisionPadding`). */
	readonly CollisionPadding: number
	/** Whether a player controls the unit: the game holds such units apart from each other by more. */
	readonly IsControllableByAnyPlayer: boolean
	/** Whether it is a structure: the game keeps both paddings between one and any unit. */
	readonly IsBuilding: boolean
}
/**
 * How ground units get in each other's way and how to block one with others: the distances the
 * game holds between two units, its waits, and a `BlockSession` that places blockers round a
 * target. Use the `BodyBlockSDK` instance.
 */
interface CBodyBlock {
	/** The coefficients sessions read. */
	readonly Tuning: BlockTuning
	/** Seconds a unit stands after its step ran into another unit, before it looks for a way round. */
	get ContactWait(): number
	/**
	 * Cosine of the widest angle off a unit's way at which a unit walking away ahead of it still
	 * makes it wait.
	 */
	get LookCone(): number
	/**
	 * Distance between the centres of `a` and `b` at which neither steps nearer: both hulls, and
	 * both paddings unless one is a player's unit and the other nobody's.
	 * @example
	 * const near = BodyBlockSDK.Contact(hero, enemy)
	 */
	Contact(a: IBlockBody, b: IBlockBody): number
	/**
	 * Distance from `mover`'s next step within which `ahead`, walking away from it, makes it wait
	 * (`LookWait`); 0 when it never does: a player's unit behind one nobody controls.
	 */
	LookReach(mover: IBlockBody, ahead: IBlockBody): number
	/**
	 * Seconds `mover` stands when `ahead` walks away from it within `LookReach`; the game draws
	 * each wait up to 0.05 either side of it. No order ends the wait.
	 */
	LookWait(mover: IBlockBody, ahead: IBlockBody): number
	/**
	 * How wide, in units along `mover`'s way, the span is in which `ahead` both stands within
	 * `LookReach` of `mover`'s next step of `step` units and is not yet passed by on the way round
	 * it; 0 or less when `ahead` cannot hold `mover` by walking on.
	 */
	HoldBand(mover: IBlockBody, ahead: IBlockBody, step: number): number
	/**
	 * Whether `count` blockers standing evenly on a ring of `radius` round a target leave it no
	 * way out: the gap between two neighbours is narrower than two `contact`s
	 * (`Contact` of the target and a blocker).
	 */
	Seals(count: number, radius: number, contact: number): boolean
	/** The radius below which a ring of `count` blockers seals (`Seals`); 0 for fewer than three. */
	SealRadius(count: number, contact: number): number
	/**
	 * A session that places blockers round `target` and says what each does; call its `Update`
	 * once a tick and read `OrderOf` for each blocker.
	 * @example
	 * const session = BodyBlockSDK.Session(enemy)
	 * session.Update(
	 * 	illusions,
	 * 	ExecuteOrder.EstimateDispatchDelay(enemy) + GameState.InputLag + GameState.TickInterval
	 * )
	 */
	Session(target: Unit): BlockSession
}
/** The distances and waits ground units keep each other at, and sessions that block a unit with others. */
declare const BodyBlockSDK: CBodyBlock
