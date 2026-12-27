// AUTO-GENERATED - do not edit.
/**
 * Whose a unit's orders are among the scripts. A script that orders a unit holds it for
 * `ScriptYield` seconds, unless the order is a toggle or an immediate cast such as Power Treads;
 * the player's orders hold nothing. A script that names itself (`OrderOwner`) has its orders to a
 * unit another script holds dropped (`EOrderDrop.Yielded`), escapes excepted; one that names none
 * is never dropped for it. `Guard`, and `Claim` while `BlockClaimed` is on, block the player's
 * orders that would break a dodge or a combo. Its settings are in the main menu by the humanizer.
 * @example
 * if (OrderPolicy.YieldOf(hero, owner) === EOrderYield.None) {
 * 	hero.CastPosition(ability, point)
 * }
 */
declare class COrderPolicy {
	/** Seconds a unit is another script's after it ordered the unit. */
	public ScriptYield: number
	/** Whether the player's walks, attacks and casts at a unit are blocked for a unit a script claims. */
	public BlockClaimed: boolean
	/** How many of the player's orders were blocked for units a script claimed. */
	public get BlockedOrders(): number
	/** Whether any script claims units. */
	public get Claiming(): boolean
	/** What the cursor waits on between a claiming script's orders: the first claim's target. */
	public get ClaimTarget(): Nullable<Vector3 | Entity>
	/**
	 * Claims `units` for `owner`'s combo; called again, the claim takes the new units and target.
	 * The humanizer's cursor waits on `target` between the combo's orders. With no target it
	 * follows the player's cursor, but while that points off the humanizer's screen the camera
	 * stays where the combo took it: a click of the player's moves it to the click, and after
	 * `Release` it follows the player's cursor again.
	 * @example
	 * OrderPolicy.Claim(owner, [hero], enemy)
	 * OrderPolicy.Claim(owner, [double])
	 */
	public Claim(owner: OrderOwner, units: readonly Unit[], target?: Nullable<Vector3 | Entity>): void
	/** Lets `owner`'s claim go. */
	public Release(owner: OrderOwner): void
	/**
	 * Guards `unit` for a script's dodge: `ability` is up at the game time `upAt` and has to hold
	 * until `until`. Until `upAt` the player's orders to the unit that would cut a cast short are
	 * blocked, and until `until` those that would end the guard early (`Ability.GuardBrokenBy`).
	 * A walk out of what is about to land guards with no ability and `upAt` equal to `until`. A
	 * later guard on the unit replaces the earlier one.
	 * @example
	 * OrderPolicy.Guard(hero, phaseShift, hero.ResponseTime(phaseShift), threat.LandsUntil(hero, 3))
	 * OrderPolicy.Guard(hero, undefined, passed, passed)
	 */
	public Guard(unit: Unit, ability: Nullable<Ability>, upAt: number, until: number): void
	/**
	 * Whether the guard a script put up on `unit` by `ability` still has to hold at the game time
	 * `now` (`Guard`): what would end it early is to wait.
	 * @example
	 * const wait = OrderPolicy.Guarding(tusk, snowball)
	 */
	public Guarding(unit: Unit, ability: Ability, now?: number): boolean
	/**
	 * Whether the player's `order` would end a guard a script put up on one of its units, at the
	 * game time `now` (`Guard`).
	 */
	public BreaksGuard(order: ExecuteOrder, now?: number): boolean
	/**
	 * The player's last order to `unit` that its guard blocked (`Guard`), and forgets it: a script
	 * gives it again once its dodge is over. None when a later one of the player's went.
	 * @example
	 * const order = OrderPolicy.TakeBlocked(hero)
	 * if (order?.OrderType === dotaunitorder_t.DOTA_UNIT_ORDER_MOVE_TO_POSITION) {
	 * 	hero.MoveTo(order.Position)
	 * }
	 */
	public TakeBlocked(unit: Unit): Nullable<ExecuteOrder>
	/** The script whose claim holds `unit`; none. */
	public ClaimOf(unit: Unit): Nullable<OrderOwner>
	/**
	 * Whose `unit`'s orders are for `owner` at the game time `now`: another script's within its
	 * yield, else the owner's own.
	 */
	public YieldOf(unit: Unit, owner: OrderOwner, now?: number): EOrderYield
	/**
	 * Blocks the player's `order` when it would end a script's guard on its units (`BreaksGuard`),
	 * or walks, attacks or casts at a unit for a unit a script claims, while `BlockClaimed` is on;
	 * true when it does, counted in `BlockedOrders`.
	 */
	public Block(order: ExecuteOrder): boolean
	/**
	 * Notes a script's `order` given at the game time `now`; the player's own holds no script's, nor
	 * does one that leaves its units to what they do (`LeavesUnits`): Power Treads switched for
	 * another script's cast.
	 */
	public Note(order: ExecuteOrder, now?: number): void
	/** Forgets every order noted, every claim and every guard: a new connection, the game's end. */
	public Reset(): void
}
/** Whose a unit's orders are among the scripts; the main menu's humanizer settings drive it. */
declare const OrderPolicy: COrderPolicy
