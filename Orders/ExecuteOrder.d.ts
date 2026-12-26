// AUTO-GENERATED - do not edit.
/**
 * An order to the game: its type, the units it is given to, what it is at. A unit's order methods
 * (`Unit.MoveTo`, `Unit.CastTarget` and the rest) give one through `PrepareOrder` and return it;
 * `Stage` follows it to the game. The statics hold the humanizer's queue and its settings: how its
 * cursor moves, how long a unit pauses after a cast, how far a cast or a walk is spread.
 */
declare class ExecuteOrder {
	/** What the order does: a walk, an attack, a cast, a purchase and so on. */
	public readonly OrderType: dotaunitorder_t
	/**
	 * What the order is at: an entity, or a number the game takes as it is, such as an entity's
	 * index or `PreGameAdjustItemAssigment`'s item id. None for a script's order at a point or
	 * at nothing.
	 */
	public readonly Target: Nullable<Entity | number>
	/**
	 * The point the order clicks, a copy of the one given; (0, 0, 0) for an order with none.
	 * The humanizer's spread may move it (`GivenPosition` keeps the given one), and so does a
	 * click at the cursor (`CursorBound`), onto the ground under it.
	 */
	public readonly Position: Vector3
	/**
	 * The units the order is given to; empty for a script's order given to no unit, such as
	 * `Buyback` or `Glyph`. Units of a later order that rode this one (`MergedInto`) are added
	 * to it.
	 */
	public readonly Issuers: Unit[]
	/**
	 * Whether the order goes after what its units already do, as with Shift held, rather than
	 * in its place.
	 */
	public readonly Queue: boolean
	/** Whether the order is sent with the game's flag to show its effects set. */
	public readonly ShowEffects: boolean
	/**
	 * Whether the player gave the order; false for one a script built. In the humanizer's queue
	 * the player's own go before a script's unless that one goes `Now` or is an escape
	 * (`EOrderPriority.Escape`).
	 */
	public IsPlayerInput: boolean
	/**
	 * The user command the humanizer writes for the game: where its cursor and camera are, and the
	 * world point under its cursor. Undefined before the first frame is drawn.
	 */
	public static LastUserCmd: UserCmd
	/**
	 * The humanizer's queue, the order it works on at the head. Each entry holds the order, the
	 * `hrtime` it entered the queue at, whether the cursor went to the minimap for it, and whether
	 * it was sent already: one sent ahead of its cursor (`PrefireOrders`) stays at the head while
	 * the cursor goes on to it. Orders waiting out a cast, a pause or a reaction are not in it.
	 */
	public static readonly orderQueue: [ExecuteOrder, number, boolean, boolean][]
	/**
	 * The last walk to a point the humanizer took: the point, when by `hrtime`, and its units. The
	 * same walk of the same units within moments of it is the same click, and goes no further.
	 */
	public static lastMove: Nullable<[Vector3, number, readonly Unit[]]>
	/**
	 * Whether each order's way through the humanizer is logged to the console: when it is given,
	 * when it waits at the head, when it is sent, finished or dropped.
	 */
	public static DebugOrders: boolean
	/**
	 * Whether the humanizer draws, in a game, what its camera shows with its three zones, and its
	 * own cursor with a line to the target of the order at the head. Nothing while it is off.
	 */
	public static DebugDraw: boolean
	/**
	 * Whether the humanizer logs its camera and what moved it, its cursor and where it goes, the
	 * player's camera and cursor, and each order's way through it: one JSON line a record, appended
	 * to the string `globalThis.__humanizerLogBuf`.
	 */
	public static get DebugLog(): boolean
	public static set DebugLog(on: boolean)
	/**
	 * How many holds scripts keep on the humanizer between their orders: raise it before a run of
	 * orders and lower it after. While above 0, its camera does not follow the player's, and its
	 * cursor stays on the last order's target, or goes to `HoldOrdersTarget`, rather than back to
	 * the player's; with neither, or after a walk at the player's cursor (`AtCursor`), it does go
	 * back. Reset to 0 when a game ends and when the humanizer is turned off.
	 */
	public static HoldOrders: number
	/**
	 * What the humanizer's cursor goes to and waits on, a point or an entity, while `Holding`, once
	 * the last order left it no target to stay on and was no walk at the player's cursor
	 * (`AtCursor`).
	 */
	public static HoldOrdersTarget: Nullable<Vector3 | Entity>
	/**
	 * The unit the humanizer's camera stays centred on while `HoldOrders` is above 0, as with the
	 * key that centres the camera on a hero held down, so orders near the unit never wait for a
	 * pan; a point it shows where a click lands is clicked where it is, one outside that part
	 * still moves it, as does a unit it cannot click without a pan. None, or the unit dead or
	 * gone: the camera moves for each order's target.
	 * @example
	 * ExecuteOrder.HoldOrders++
	 * ExecuteOrder.HoldOrdersCamera = hero
	 */
	public static HoldOrdersCamera: Nullable<Unit>
	/**
	 * Whether the script that holds its orders (`HoldOrders`) steers its unit by hand: walk after
	 * walk a few ticks apart, as with the right button held and the cursor led ahead of the unit -
	 * a creep block. The cursor then goes on to each walk's point with no reaction before it
	 * (`cursorReactionMs`): the hand is already leading it.
	 * @example
	 * ExecuteOrder.HoldOrders++
	 * ExecuteOrder.HoldOrdersSteer = true
	 */
	public static HoldOrdersSteer: boolean
	/**
	 * The unit or point the humanizer's cursor goes to and waits on while its queue holds no order,
	 * the camera moved there first when it is off screen, so a script's order at it soon finds the
	 * cursor there: a last hit's creep, a blink's point while it cools down. A new one is reacted
	 * to first (`cursorReactionMs`); a point moved elsewhere moves the wait without one. The
	 * player's click or a script's walk at the player's cursor (`AtCursor`) takes it back. None:
	 * the cursor waits as it would. A script clears only what it set.
	 * @example
	 * ExecuteOrder.PreAim = inRange ? creep : undefined
	 * @example
	 * ExecuteOrder.PreAim = blink.CanBeCasted() ? undefined : hero.InFront(blink.CastRange)
	 */
	public static PreAim: Nullable<Entity | Vector3>
	/**
	 * How far an order's target may lie from where the humanizer's camera looks, in default camera
	 * distances (`CameraSDK.DefaultDistance`), before the camera gets there by the minimap rather
	 * than by a pan. A script's walk, attack-move, patrol, cast at a point or scan that far off is
	 * given by a click on the minimap, unless a jump to one of the player's units shows its point.
	 */
	public static cameraMinimapSpaces: number
	/**
	 * Speed, world units a second, the humanizer's camera pans at for an order, by the screen's edge
	 * or the arrows, whichever way it goes: the pan of a player whose "Camera speed" is 8000, the
	 * owner's choice whatever the player's own `dota_camera_speed` is. The player's grip and arrows
	 * move it at their own camera's speed instead.
	 */
	public static cameraSpeed: number
	/**
	 * Whether the humanizer pans its camera for an order by holding the arrows, its cursor waiting
	 * where the target comes into view, rather than by taking the cursor to the screen's edge.
	 */
	public static CameraByArrows: boolean
	/**
	 * Top speed of the humanizer's cursor, in screen widths a second, a pixel up counting as one
	 * across. Each glide draws its own between 0.8 and 1.25 times this.
	 */
	public static cursorSpeed: number
	/**
	 * The braking the humanizer's cursor plans for as it nears its target, in screen widths a
	 * second squared: it goes no faster than would let it stop at this rate on the way left. Each
	 * glide draws its own between 0.82 and 1.18 times this.
	 */
	public static cursorSpeedMinAccel: number
	/**
	 * The most the humanizer's cursor changes its velocity by in a second, in screen widths a
	 * second squared: how fast it gets up to speed. Each glide draws its own between 0.82 and 1.18
	 * times this.
	 */
	public static cursorSpeedMaxAccel: number
	/**
	 * Factor on the humanizer cursor's top speed, acceleration and braking while another order
	 * waits in the queue behind the one at the head, or that one is an escape
	 * (`EOrderPriority.Escape`). A glide so sped up starts with no reaction (`cursorReactionMs`).
	 */
	public static cursorBacklogBoost: number
	/**
	 * How far past its target, in screen widths, the humanizer's cursor may land when it arrives
	 * above 45% of its top speed; it comes back to the target after. 0 for none.
	 */
	public static cursorOvershoot: number
	/**
	 * Reaction, in ms, before the cursor glides from rest to the target of a script's order with no
	 * other order waiting behind it; none for the player's own orders nor for an escape
	 * (`EOrderPriority.Escape`), timed by what it flees.
	 */
	public static cursorReactionMs: number
	/**
	 * How far the humanizer's cursor bows off the straight line of a glide at its middle, as a
	 * share of the glide's length. Each glide draws its bow between 0.4 and 1.6 times this, to a
	 * random side. 0 for straight glides.
	 */
	public static cursorArc: number
	/**
	 * Chance, 0 to 1, that a glide of the humanizer's cursor first stops short of its target
	 * (`cursorUndershoot`) and then corrects onto it. Never for an escape
	 * (`EOrderPriority.Escape`).
	 */
	public static cursorCorrectionChance: number
	/**
	 * How far short of its target a correcting glide (`cursorCorrectionChance`) first stops, as a
	 * share of the glide's length: drawn between 0.4 and 1.4 times this, at most 0.35.
	 */
	public static cursorUndershoot: number
	/**
	 * Whether an order goes as it comes to the head of the humanizer's queue, ahead of the cursor,
	 * which follows; with this off, an order goes with the cursor on its target.
	 */
	public static PrefireOrders: boolean
	/**
	 * Lower bound, in seconds, of a unit's pause after a script's cast by it is sent, which holds
	 * its next script's cast: each such cast draws the pause between this and `CastPauseMax`, and
	 * `EstimateDispatchDelay` counts what is left. The player's casts, swings through a cast (orbs)
	 * and immediate casts (`DOTA_ABILITY_BEHAVIOR_IMMEDIATE`) neither keep nor start one; an escape
	 * (`EOrderPriority.Escape`) keeps none. It holds for clicks at the cursor (`CursorBound`) too,
	 * not for orders that go raw (`unsafeMode`). `CastPauseMax` 0 for none.
	 * @example
	 * ExecuteOrder.CastPauseMin = 0
	 * ExecuteOrder.CastPauseMax = 0.2
	 */
	public static CastPauseMin: number
	/** The upper bound of `CastPauseMin`'s pause, in seconds. */
	public static CastPauseMax: number
	/**
	 * Lower bound, in game units, of how far the humanizer moves a script's cast at a point off it,
	 * at a random angle: each draws the distance between this and `CastSpreadMax`, at most
	 * `CastSpreadRadiusShare` of `Ability.AOERadius`, so with that share finite a cast with no area
	 * keeps its point. So do an ability that keeps it (`Ability.KeepsCastPoint`), a double tap
	 * (`Tapped`), a moved point `Ability.CanPlaceAt` turns down and any cast past the humanizer.
	 * `GivenPosition` keeps the point as given; `CastSpreadMax` 0 for none.
	 * @example
	 * ExecuteOrder.CastSpreadMin = 15
	 * ExecuteOrder.CastSpreadMax = 60
	 */
	public static CastSpreadMin: number
	/** The upper bound of `CastSpreadMin`'s offset, in game units. */
	public static CastSpreadMax: number
	/**
	 * The share of the ability's area of effect (`Ability.AOERadius`) the offset of `CastSpreadMin`
	 * stays within, so the cast still covers what it was aimed at; `Infinity` for no limit.
	 */
	public static CastSpreadRadiusShare: number
	/**
	 * Bounds, in game units, of how far a script's walk to a point it worked out lands from that
	 * point (`PrepareOrder`'s `computed`): a kite spot, an approach - drawn anew between the two for
	 * each such walk, at a random angle, so the unit does not walk to the exact computed point every
	 * time. A walk after the player's cursor keeps its point. None while the humanizer is off or
	 * bypassed; `MoveSpreadMax` 0 for none.
	 * @example
	 * ExecuteOrder.MoveSpreadMin = 20
	 * ExecuteOrder.MoveSpreadMax = 80
	 */
	public static MoveSpreadMin: number
	/** The upper bound of `MoveSpreadMin`'s offset, in game units. */
	public static MoveSpreadMax: number
	/**
	 * Whether the humanizer runs with no player's cursor to follow: its cursor starts at a random
	 * spot of the screen, `InputManager.CursorOnWorld` reads it instead of the player's, and
	 * between orders it never follows the player. Off by default.
	 */
	public static IsStandalone: boolean
	/**
	 * Whether orders go raw past the humanizer: each goes to the game as soon as it is given, once
	 * no cast it keeps (`KeepsCast`) holds it, with no cursor, camera, pause, reaction or spread,
	 * and `EstimateDispatchDelay` reads 0. With `EmulateHumanizerOff` on they go as clicks at the
	 * cursor instead (`CursorBound`). Off by default.
	 */
	public static unsafeMode: boolean
	/**
	 * How far, in game units, a script's walk, attack-move or cast at a point may lie from the
	 * ground under the cursor (`InputManager.CursorOnWorld`) and still go as a click there while
	 * orders are bound to the cursor (`CursorBound`); it is moved onto that ground. Under the
	 * humanizer, a script's walk this near it counts as given at the player's cursor (`AtCursor`).
	 * The player's own click lands on that ground while the cursor stands still, and mostly within
	 * 42 units of it while the cursor sweeps.
	 * @example
	 * ExecuteOrder.CursorReach = 40
	 */
	public static CursorReach: number
	/**
	 * In unsafe mode (`unsafeMode`), where the humanizer is bypassed, orders are bound to the
	 * cursor as with the humanizer off (`CursorBound`) rather than going raw: for testing what a
	 * script does without the humanizer. Elsewhere it changes nothing.
	 * @example
	 * ExecuteOrder.EmulateHumanizerOff = true
	 */
	public static EmulateHumanizerOff: boolean
	/**
	 * Orders by native CUnitOrder
	 *
	 * @param position default: new Vector3(0,0,0)
	 * @param ability the ability or item the order uses, itself or its entity's index; for a
	 * purchase, the item's id
	 * @param issuer default: DOTA_ORDER_ISSUER_PASSED_UNIT_ONLY
	 */
	constructor(
	/** What the order does: a walk, an attack, a cast, a purchase and so on. */
	OrderType: dotaunitorder_t, 
	/**
	 * What the order is at: an entity, or a number the game takes as it is, such as an entity's
	 * index or `PreGameAdjustItemAssigment`'s item id. None for a script's order at a point or
	 * at nothing.
	 */
	Target: Nullable<Entity | number>, 
	/**
	 * The point the order clicks, a copy of the one given; (0, 0, 0) for an order with none.
	 * The humanizer's spread may move it (`GivenPosition` keeps the given one), and so does a
	 * click at the cursor (`CursorBound`), onto the ground under it.
	 */
	Position: Vector3 | undefined, ability: Nullable<Ability | number>, 
	/**
	 * The units the order is given to; empty for a script's order given to no unit, such as
	 * `Buyback` or `Glyph`. Units of a later order that rode this one (`MergedInto`) are added
	 * to it.
	 */
	Issuers: Unit[], 
	/**
	 * Whether the order goes after what its units already do, as with Shift held, rather than
	 * in its place.
	 */
	Queue?: boolean, 
	/** Whether the order is sent with the game's flag to show its effects set. */
	ShowEffects?: boolean, 
	/**
	 * Whether the player gave the order; false for one a script built. In the humanizer's queue
	 * the player's own go before a script's unless that one goes `Now` or is an escape
	 * (`EOrderPriority.Escape`).
	 */
	IsPlayerInput?: boolean)
	/**
	 * The ability or item the order uses, given by itself or by its entity's index; undefined for
	 * an order that names none, and for a purchase, which names its item by the item's id.
	 * @example
	 * if (order.Ability instanceof Item && order.Ability.Name === "item_blink") {
	 * 	// a blink is being cast
	 * }
	 */
	public get Ability(): Nullable<Ability>
	/**
	 * Seconds an order given now waits before the humanizer sends it: the cursor's way through each
	 * order that goes ahead of it, or `caster`'s own waits when longer, then its own way to
	 * `target` unless `PrefireOrders` is on. A way is a glide from where the cursor is, a camera
	 * pan at `cameraSpeed` or a minimap click; an order that needs no cursor takes a game tick, and
	 * one already sent what is left of its way. Glides follow `cursorSpeed` and its
	 * accelerations, without their random spread.
	 * @param priority its rank: a waiting order goes ahead of it when that one goes `now` and this
	 * does not, or ranks in a higher tier (an escape, then the player's own) or at least as high in
	 * the same tier; the order already sent at the head goes ahead unless `now`
	 * @param now whether it goes ahead of every waiting order that does not
	 * @param caster the unit it is given to, whose pause after a cast (`CastPauseMin`) and reaction
	 * to an enemy hero `target` (`TargetReaction`) count; neither does for an escape
	 * @returns only `caster`'s waits while orders go as clicks at the cursor (`CursorBound`), and 0
	 * while they go raw (`unsafeMode`)
	 * @example
	 * const wait =
	 * 	ExecuteOrder.EstimateDispatchDelay(target, EOrderPriority.Attack) + GameState.InputLag
	 * const cast = ExecuteOrder.EstimateDispatchDelay(target, EOrderPriority.Cast, false, hero)
	 */
	public static EstimateDispatchDelay(target?: Vector3 | Entity, priority?: EOrderPriority, now?: boolean, caster?: Unit): number
	/**
	 * Whether `unit` has a cast still to show it took: one waiting in the humanizer's queue or held
	 * back there (`HoldBack`), not queued after what the unit does (`but` left out), or one sent and
	 * neither `Started` nor `Lost` yet, its unit perhaps still walking or turning to it. A swing
	 * through a cast (an orb) is an attack and does not count.
	 */
	public static CastOnItsWay(unit: Unit, but?: ExecuteOrder): boolean
	/**
	 * Moves out of the humanizer's queue every unsent order that has to wait now: one that would
	 * cut a cast or a channel of its units it keeps (`KeepsCast`), a script's cast whose units are
	 * in their pause (`CastPauseMin`), a script's cast or attack whose units still react to its
	 * hero (`TargetReaction`). `ReleaseHeld` lets them go. The humanizer calls it before it takes
	 * the next order.
	 */
	public static HoldBack(): void
	/**
	 * The units in their pause after their last cast sent (`CastPauseMin`); what is left of each
	 * one's is `CastPauseLeft`.
	 * @example
	 * for (const unit of ExecuteOrder.PausedUnits) {
	 * 	console.log(unit.Name, ExecuteOrder.CastPauseLeft(unit))
	 * }
	 */
	public static get PausedUnits(): IterableIterator<Unit>
	/** Seconds left of `unit`'s pause after its last cast sent (`CastPauseMin`); 0 for none. */
	public static CastPauseLeft(unit: Unit): number
	/**
	 * The ground under the cursor that gives the orders now: the humanizer's while orders go
	 * through it, else the player's (`InputManager.CursorOnWorld`). An order at it waits for no
	 * glide of the humanizer's cursor nor its reaction before one (`EstimateDispatchDelay`). The
	 * vector is the live one: clone it to keep it.
	 * @example
	 * const spot = ExecuteOrder.CursorPoint.Clone()
	 * const wait = ExecuteOrder.EstimateDispatchDelay(spot)
	 */
	public static get CursorPoint(): Vector3
	/**
	 * How many orders wait, not sent yet: in the humanizer's queue, or for a cast or a channel of
	 * their units to end.
	 */
	public static get Unsent(): number
	/**
	 * Lets go the orders that waited for a cast or a channel to end, or for a pause after a cast,
	 * now that it has, and drops the waiting orders past their time; once a tick.
	 */
	public static ReleaseHeld(): void
	/**
	 * Notes an order the game sends itself - the player's, with the humanizer off: it takes the next
	 * number of the order sequence (`TakenAt`).
	 */
	public static NoteGameSent(): void
	/**
	 * Marks as taken (`TakenAt`) each order sent whose number in the order sequence is at most
	 * `taken`, the last the server took (`Player.ServerOrderSequenceNumber`); each order sent gets
	 * the next number. With none left untaken the count moves on past `taken`; once the oldest has
	 * waited over 3 seconds, every untaken order loses its number and the count restarts past
	 * `taken`. A negative `taken` does nothing. The SDK calls it once a tick.
	 */
	public static Take(taken: number): void
	/**
	 * Moves the casts sent on: started once the game shows them take, lost once their time has
	 * passed or their units have left the game; once a tick.
	 */
	public static Confirm(): void
	/**
	 * Drops every order still waiting whose time (`NotAfter`) has passed, every one whose units
	 * have all left the game, and every cast whose ability went off while it waited (`Spent`).
	 */
	public static DropExpired(): void
	/**
	 * Moves the order to go next to the head of the humanizer's queue, unless the head is already
	 * sent. It picks among unsent orders that no earlier unsent order of their units holds back (an
	 * escape or the player's own passes a script's): the player's own before a script's that is no
	 * escape, then one that goes `now`, then an escape, then the player's own, then the higher
	 * `Priority`, then the earlier in the queue. The humanizer calls it before it takes a new head.
	 */
	public static Promote(): void
	/**
	 * Whether a script holds the humanizer's cursor on a target between its orders: it claims units
	 * with a target to wait on (`OrderPolicy.Claim`), or raised `HoldOrders`. A claim with none
	 * leaves the cursor and the camera to the player between the script's orders.
	 */
	public static get Holding(): boolean
	/** What the humanizer's cursor waits on between a holding script's orders. */
	public static get AimTarget(): Nullable<Vector3 | Entity>
	/**
	 * Whether an order that goes now, or one of the player's own, waits in the queue, first of its
	 * units, unsent: the head already sent gives its place to it at once, its cursor not waited for.
	 */
	public static get UrgentWaiting(): boolean
	/**
	 * Takes back every order given to `unit` that still waits in the queue, as `Cancel` does each;
	 * how many there were.
	 * @example
	 * ExecuteOrder.CancelQueued(hero)
	 */
	public static CancelQueued(unit: Unit): number
	/**
	 * Takes every queued order `which` picks out of the queue unsent, each dropped for `reason`;
	 * how many there were. The humanizer's when a target is lost, the cursor never gets to it or it
	 * starts over.
	 */
	public static Discard(which: (order: ExecuteOrder) => boolean, reason: EOrderDrop): number
	/**
	 * Forgets the casts sent that the game has yet to show taking, and the orders the server has yet
	 * to take with the count of its order sequence, for a match that is over: the game will show
	 * none of them, and they are not settled into the next one.
	 */
	public static ForgetUnderway(): void
	/**
	 * Whether the head of the queue, unsent, waits for its cursor on a script's order while an
	 * escape or the player's own waits behind it that may lead (`MayLead`): the humanizer leaves the
	 * head for it - neither waits out the cursor's way to a script's order.
	 */
	public static get OvertakeWaiting(): boolean
	/**
	 * Whether the humanizer is off: the player's cursor, camera and orders reach the game as they
	 * are, and a script's orders go only as clicks at the cursor (`CursorBound`) unless they go raw
	 * (`unsafeMode`). Changing it raises `HumanizerStateChanged`; turning the humanizer off drops
	 * every waiting order (`EOrderDrop.Reset`). The humanizer switch in Settings sets it.
	 */
	public static get DisableHumanizer(): boolean
	public static set DisableHumanizer(newVal: boolean)
	/**
	 * Whether an order that needs the cursor goes wherever it points - a walk, an attack, a cast at
	 * a point or a unit: with the humanizer on, or with orders given raw; otherwise only as a click
	 * at the cursor (`CursorBound`).
	 * @example
	 * if (ExecuteOrder.CursorOrdersGo) {
	 * 	hero.MoveTo(escape.Position)
	 * }
	 */
	public static get CursorOrdersGo(): boolean
	/**
	 * Whether a script's orders go only as clicks the player could give now: the humanizer off
	 * outside `unsafeMode`, or `EmulateHumanizerOff` on in it. An order goes at the unit under the
	 * cursor, the rune or item under it, or a point within `CursorReach` of the ground there, moved
	 * onto it - a scan among them; so do a double tap and the orders with nothing in the world to
	 * click, such as a cast at nothing, a stop, a hold, a toggle, a skill learned, a purchase or a
	 * buyback. The rest, a vector cast among them, are dropped (`EOrderDrop.HumanizerOff`).
	 * @example
	 * if (ExecuteOrder.CursorBound && InputManager.UnitUnderCursor === enemy) {
	 * 	hero.CastTarget(nuke, enemy)
	 * }
	 */
	public static get CursorBound(): boolean
	/**
	 * Builds an order (`fromObject`) and gives it (`ExecuteQueued`): into the humanizer's queue, or
	 * straight to the game when it needs no cursor or does not go through the humanizer. The order
	 * it returns follows its way (`Stage`, `DropReason`). A script that names itself as `owner` has
	 * its orders but escapes dropped (`EOrderDrop.Yielded`) while their units are another script's
	 * for the moment (`OrderPolicy`).
	 * @param order the order's own fields, then how the humanizer weighs it:
	 * `owner`, who gives it, `OrderOwner.Script` for a script that names none;
	 * `priority`, its rank against waiting orders of other units, by its type when not given;
	 * `notAfter`, the game time it has to go by, else it is dropped (`EOrderDrop.Expired`);
	 * `now`, ahead of every waiting order that does not, cutting short the cursor's way to one
	 * already sent;
	 * `replaces`, in the place of its owner's waiting orders that share a unit with it, when both
	 * need the cursor and each ranks lower, or as high and of its type but no cast
	 * (`EOrderDrop.Replaced`), never for an order queued after what its units do;
	 * `merges`, a walk or an attack whose units join a waiting order of its owner that merges too
	 * and is the same click (`MergedInto`);
	 * `keepsCast`, it waits while it would cut a cast or a channel of its units short, a cast still
	 * on its way included (`CastOnItsWay`), or a swing's attack point (`KeepsCast`), never for an
	 * escape;
	 * `aimAt`, the enemy unit a cast at a point or at nothing is meant for, whose reaction holds it
	 * (`TargetReaction`);
	 * `computed`, a walk to a point the script worked out, which the humanizer spreads
	 * (`MoveSpreadMin`);
	 * `steers`, a walk of a unit the script leads step after step, as a body block does: the
	 * cursor goes on to its point with no reaction first (`Steers`);
	 * `byCursor`, a cast at a point the player's cursor picks, such as a blink on a held key: given
	 * within `CursorReach` of the ground under it, it goes as a script's walk there does
	 * (`AtCursor`) - the humanizer's cursor follows the player's for it, wherever on the screen
	 * that is;
	 * `after`, the order of its giver a `queue`d one follows - a walk, then the attack-move queued
	 * behind it: the units of another such pair that is the same two clicks ride both
	 * (`Follows`), where a queued order with none rides nothing
	 * @example
	 * const order = ExecuteOrder.PrepareOrder({
	 * 	orderType: dotaunitorder_t.DOTA_UNIT_ORDER_MOVE_TO_POSITION,
	 * 	issuers: [hero],
	 * 	position,
	 * 	isPlayerInput: false
	 * })
	 * if (order.Stage === EOrderStage.Dropped) {
	 * 	console.log(order.DropReason)
	 * }
	 */
	public static PrepareOrder(order: {
		orderType: dotaunitorder_t
		isPlayerInput: boolean
		target?: Entity | number
		position?: Vector3
		ability?: Ability | number
		issuers?: Unit[]
		queue?: boolean
		showEffects?: boolean
		owner?: OrderOwner
		priority?: EOrderPriority
		notAfter?: number
		now?: boolean
		replaces?: boolean
		keepsCast?: boolean
		merges?: boolean
		aimAt?: Unit
		computed?: boolean
		steers?: boolean
		byCursor?: boolean
		after?: ExecuteOrder
	}): ExecuteOrder
	/**
	 * Buys the local player's hero back: a script's order given to no unit, as `PrepareOrder` gives
	 * one.
	 */
	public static Buyback(queue?: boolean, showEffects?: boolean): void
	/**
	 * Uses the glyph of fortification of the local player's team: a script's order given to no
	 * unit, as `PrepareOrder` gives one.
	 */
	public static Glyph(queue?: boolean, showEffects?: boolean): void
	/**
	 * Paints the river at `position` (`DOTA_UNIT_ORDER_CAST_RIVER_PAINT`): a script's order of the
	 * local player given to no unit, as `PrepareOrder` gives one.
	 */
	public static CastRiverPaint(position: Vector3, queue?: boolean, showEffects?: boolean): void
	/**
	 * Gives `DOTA_UNIT_ORDER_PREGAME_ADJUST_ITEM_ASSIGNMENT` with `itemID` as its target: a
	 * script's order of the local player given to no unit, as `PrepareOrder` gives one.
	 */
	public static PreGameAdjustItemAssigment(itemID: number, queue?: boolean, showEffects?: boolean): void
	/**
	 * Scans the area at `position` (`DOTA_UNIT_ORDER_RADAR`): a script's order of the local player
	 * given to no unit, as `PrepareOrder` gives one.
	 */
	public static Scan(position: Vector3, queue?: boolean, showEffects?: boolean): void
	/**
	 * Builds the order `PrepareOrder` would give, without giving it: nothing is queued or sent
	 * until `ExecuteQueued` gives it, or `Execute` sends it to the game past the humanizer's queue.
	 * `PrepareUnitOrders` listeners see a script's order as it is built.
	 */
	public static fromObject(order: {
		orderType: dotaunitorder_t
		isPlayerInput: boolean
		target?: Entity | number
		position?: Vector3
		ability?: Ability | number
		issuers?: Unit[]
		queue?: boolean
		showEffects?: boolean
		owner?: OrderOwner
		priority?: EOrderPriority
		notAfter?: number
		now?: boolean
		replaces?: boolean
		keepsCast?: boolean
		merges?: boolean
		aimAt?: Unit
		computed?: boolean
		steers?: boolean
		byCursor?: boolean
		after?: ExecuteOrder
	}): ExecuteOrder
	/**
	 * Whether it is a walk of a unit its script leads step after step (`PrepareOrder`'s `steers`),
	 * as a player leads a creep block: the humanizer's cursor goes on to its point with no reaction
	 * before it (`cursorReactionMs`), other orders waiting or not. `HoldOrdersSteer` says the same
	 * of every walk of a script that holds its orders.
	 */
	public get Steers(): boolean
	/**
	 * Whether the order takes its units off what they do now: a walk, an attack, a stop or a hold,
	 * a pickup, an item given or dropped, a buyback, a cast at a target or a point, and a cast at
	 * nothing or a toggle that has a cast point or a channel and is not aimed by the caster's
	 * facing (`Ability.UsesRotation`). Never a queued order (`Queue`), a purchase or a skill
	 * learned.
	 * @example
	 * if (order.Interrupts && order.Issuers.includes(hero)) {
	 * 	waiting.delete(hero)
	 * }
	 */
	public get Interrupts(): boolean
	/**
	 * The order it is queued behind, as its giver named it (`after`) - the one that order's units
	 * rode, when they rode one (`MergedInto`); none for an order that named none. Two queued orders
	 * that are one click are the same click only behind the same order (`SameClick`): the units of
	 * the second then ride the first, as their walk before it rode its walk.
	 * @example
	 * const walk = ExecuteOrder.PrepareOrder({ ...move, merges: true }),
	 * 	fight = ExecuteOrder.PrepareOrder({ ...attackMove, merges: true, queue: true, after: walk })
	 */
	public get Follows(): Nullable<ExecuteOrder>
	/**
	 * Where the order is on its way to the game: queued until it is sent or dropped; one whose units
	 * rode another order (`merges`) is where that order is.
	 * @example
	 * if (order.Stage === EOrderStage.Sent) {
	 * 	console.log(GameState.RawGameTime - order.SentAt)
	 * }
	 */
	public get Stage(): EOrderStage
	/** Why the order never reached the game; `None` while it may still, or did. */
	public get DropReason(): EOrderDrop
	/** The game time the order was handed to the game; 0 before it was. */
	public get SentAt(): number
	/**
	 * The game time the client saw the server take the order: its number reached in the server's
	 * order sequence (`Player.ServerOrderSequenceNumber`) - taken, not yet shown done; 0 before, and
	 * for one the SDK did not count. The server takes an order sent alone at times only with the
	 * next one, the two in one tick.
	 * @example
	 * const late = order.TakenAt === 0 && GameState.RawGameTime > order.SentAt + GameState.AnswerLag
	 */
	public get TakenAt(): number
	/** Its number in the game's order sequence, as the SDK counts it (`TakenAt`); -1 for none. */
	public get Sequence(): number
	/** The waiting order of the same click its units rode (`merges`); none. */
	public get MergedInto(): Nullable<ExecuteOrder>
	/**
	 * Its point as it was given: `Position` is where it clicks, which the humanizer may have moved
	 * off it (`CastSpreadMin`, `MoveSpreadMin`).
	 */
	public get GivenPosition(): Vector3
	/** The enemy unit a cast at a point or at nothing is meant for (`aimAt`); none if not given. */
	public get AimAt(): Nullable<Unit>
	/**
	 * Whether the humanizer sends it without moving its cursor: a purchase, a cast at nothing, a
	 * stop, or the player's own given by a key or the HUD where their cursor was not (the courier's
	 * delivery key). A script that blocks the player's orders while it steers a unit lets these go.
	 * @example
	 * EventsSDK.on("PrepareUnitOrders", order => !blocking || order.Cursorless)
	 */
	public get Cursorless(): boolean
	/**
	 * A sent cast's deadline in game time: by then the game must show it took (its cast point,
	 * channel or cooldown begun, a swing's projectile gone) or it is `EOrderStage.Lost`. It moves
	 * later while the game holds the cast behind a swing of its unit (`Swings`). `Infinity` for an
	 * order the SDK does not follow: anything but a cast of an ability sent without `Queue`.
	 * @example
	 * if (order.Stage === EOrderStage.Sent && GameState.RawGameTime < order.DueBy) {
	 * 	// still on its way to its start
	 * }
	 */
	public get DueBy(): number
	/** Who gave the order: the player, the script that named itself, or `OrderOwner.Script`. */
	public get Owner(): OrderOwner
	/** How it ranks against the waiting orders of other units: as given, else by its type. */
	public get Priority(): EOrderPriority
	/** The game time it has to go by; dropped when it has not. Infinite unless given. */
	public get NotAfter(): number
	/** Whether it goes ahead of every waiting order that does not. */
	public get Now(): boolean
	/**
	 * Whether it waits while it would cut a cast point or a channel of its units short, and while a
	 * swing through a cast of theirs is in its attack point or waits behind one that is.
	 */
	public get KeepsCast(): boolean
	/**
	 * Whether it cuts its units' cast point short: a walk, an attack, a stop, a cast that is not
	 * immediate; never an order queued after what they do.
	 */
	public get BreaksCast(): boolean
	/**
	 * Whether it is a swing through a cast: an attack ability's cast
	 * (`DOTA_ABILITY_BEHAVIOR_ATTACK`) such as an orb, which the game plays as an attack and shows
	 * as its projectile leaves. Begun, only a stop or a hold cuts it: a walk, an attack or a cast
	 * given in its attack point waits for its backswing to end, its `DueBy` moving with it, and a
	 * `KeepsCast` order waits in the SDK for the launch. Before it begins, a later order of its
	 * units other than an item takes its place; while it walks or turns, no order waits for it.
	 */
	public get Swings(): boolean
	/**
	 * Whether it cuts its units' channel short: a walk, an attack, a stop, a cast that does not keep
	 * it (`Ability.KeepsChannel`); never an order queued after what they do.
	 */
	public get BreaksChannel(): boolean
	/**
	 * Takes the order back while it still waits in the queue; false once it was sent or dropped.
	 * @example
	 * const order = hero.CastPosition(sunStrike, point)
	 * if (!stillWanted) {
	 * 	order.Cancel()
	 * }
	 */
	public Cancel(): boolean
	/**
	 * pass Position: Vector3 at IOBuffer offset 0
	 * @param cursorWrites How many user commands written before this order already had the cursor on
	 * its target: the native side sends the order as soon as the first of them has gone to the server.
	 * @param holdsCursor Whether the order is given by the cursor on its target: while it waits for a
	 * move message, that message ends with the user command written right after it.
	 */
	public toNative(cursorWrites?: number, holdsCursor?: boolean): {
		OrderType: dotaunitorder_t
		Target: number
		Ability: number
		Issuers: number[]
		Queue: boolean
		ShowEffects: boolean
		Flags: number
		CursorWrites: number
		HoldsCursor: boolean
	}
	/**
	 * Execute order with this fields
	 * @param cursorWrites How many user commands written before it already had the cursor on its
	 * target; with none the order waits for the server to get the user command written after it.
	 * An order given with no cursor (`NeedsCursor`) - a purchase, a key - waits for none and goes
	 * with the next orders sent, as the game's own.
	 * @param holdsCursor Whether it is given by the cursor on its target: the move message it waits
	 * for ends with the user command written right after it, the cursor's later ones go in the next.
	 */
	public Execute(cursorWrites?: number, holdsCursor?: boolean): void
	/**
	 * Gives an order built with `fromObject`, as `PrepareOrder` does; `Stage` and `DropReason` tell
	 * where it got. It is dropped at once when its units are gone or someone else's (`OrderPolicy`),
	 * past `NotAfter`, or a script's walk repeating the one they are on; else it waits out a cast it
	 * keeps, their pause and reaction. The player's own that `Interrupts` replaces their waiting
	 * script's orders; an escape or a cast used as it arrives (`UsedOnArrival`), only as a stop or hold.
	 */
	public ExecuteQueued(): void
}
