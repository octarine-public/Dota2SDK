// AUTO-GENERATED - do not edit.
/**
 * One rule of the damage over time a cast or a modifier deals a unit: a tick every `Interval`
 * seconds from `Delay` to `Duration` after the ticks are laid, each `Flat` raw damage and what
 * the other fields add. It is filled from nothing (`Reset`, `Ability.DamageOverTime`), and `Deal`
 * counts what the ticks deal by a game time at a roll: the lowest only what surely lands, each
 * tick a server tick late; the average each tick as it is due; the highest each as soon as it
 * may land. `Ability.DamageUntil` and `Modifier.DamageUntil` count through it.
 * @example
 * const ticks = new DamageTicks()
 * if (frostbite.DamageOverTime(ticks, frostbite.Level)) {
 * 	const now = GameState.RawGameTime
 * 	const dealt = ticks.Deal(frostbite, enemy, now, now + ticks.Duration, -Infinity, now + 1)
 * }
 */
interface DamageTicks {
	/** Seconds between two ticks. Nothing is dealt while it is 0. */
	Interval: number
	/** Seconds from the moment the ticks are laid to the first. */
	Delay: number
	/** Seconds from the moment the ticks are laid to their end. */
	Duration: number
	/** Whether a tick due right as the ticks end still lands. */
	AtEnd: boolean
	/**
	 * Raw damage of each tick, before amplification and the target's reductions; the first
	 * tick's where it rises to `FlatMax`.
	 */
	Flat: number
	/**
	 * Raw damage a tick rises to in a straight line from `Flat`, reached `RampTime` seconds after
	 * the first tick. No rise while it is not above `Flat`.
	 */
	FlatMax: number
	/** Seconds after the first tick that a rising tick reaches `FlatMax`; 0 for no rise. */
	RampTime: number
	/**
	 * Fraction of the target's health each tick adds to its raw damage, of the health the ticks
	 * before it left.
	 */
	OfHealth: number
	/** Fraction of the target's maximum health each tick adds to its raw damage. */
	OfMaxHealth: number
	/** Raw damage of one more blow as the ticks end; 0 for none. */
	Final: number
	/** Most ticks there are, counted from the first; 0 for no limit. */
	Count: number
	/**
	 * Whether the ticks reach a unit only while it stands in the area, and for `Linger` seconds
	 * after it leaves or the area ends. At the lowest roll a unit is taken to walk out as soon as
	 * it can (`Unit.ImmobileUntil`).
	 */
	WhileInArea: boolean
	/**
	 * Seconds a unit keeps taking a cast's ticks after it leaves the area or the area ends
	 * (`WhileInArea`).
	 */
	Linger: number
	/**
	 * Whether a tick lands on the first server tick after `Interval` has passed since the last,
	 * so up to a server tick later each time: the lowest roll counts the longest gaps, the highest
	 * the shortest. The second keeps the time of the first; when a later one lands is not known.
	 */
	PerFrame: boolean
	/**
	 * Whether `Interval` and `Delay` count whole server ticks (`PastBy`) rather than seconds the
	 * server waits for on its clock, whose rounding may bring a tick one server tick later.
	 */
	WholeTicks: boolean
	/**
	 * Whether the target's status resistance shortens a cast's ticks: `Duration` falls by it,
	 * with fewer ticks, or the same ticks closer together when `KeepsTicks`.
	 */
	StatusResisted: boolean
	/**
	 * Whether the ticks keep their number when they last other than `Duration`, `Interval` and
	 * `Delay` scaled by as much: a cast's by the target's status resistance (`StatusResisted`),
	 * a modifier's to its own duration.
	 */
	KeepsTicks: boolean
	/**
	 * Whether a modifier dealing the ticks multiplies `Flat`, `FlatMax`, `OfHealth` and
	 * `OfMaxHealth` by its stack count, 1 at least.
	 */
	PerStack: boolean
	/**
	 * Game time each stack goes out at, when every stack lasts for a time of its own (`PerStack`): a
	 * tick is then dealt as many times over as stacks still stand as it lands. `undefined` while all
	 * of them last as long as the modifier.
	 */
	StackEnds: Nullable<readonly number[]>
	/**
	 * Whether renewing the modifier leaves the ticks' times as they were. Seen as it was laid,
	 * they keep that phase (`KeepTime`); first seen running, their time is not known, and the
	 * next counts a whole `Interval` on at the lowest roll, half of it at the average and one
	 * server tick on at the highest.
	 */
	PhaseKept: boolean
	/**
	 * Whether a tick strikes a unit only as it moves, by the way it went since the tick before
	 * (`OfMoveSpeed`): the lowest roll counts only the way a motion carries it
	 * (`Unit.CarriedBetween`), the others the farthest it can go (`Unit.ReachBetween`) - standing,
	 * no farther than at the pace it went at lately.
	 */
	WhileMoving: boolean
	/**
	 * Raw damage each tick adds per unit of speed the target goes at over the `Interval` before it
	 * (`WhileMoving`).
	 */
	OfMoveSpeed: number
	/**
	 * Whether each tick strikes by chance (`Ability.TickChance`): the lowest roll counts only the
	 * sure ones, the average each at its chance, the highest as many as may strike by then but one
	 * time in a hundred, the soonest of them.
	 */
	Random: boolean
	/**
	 * Seconds after the cast lands that its ticks are laid, or after a modifier dealing them
	 * around it comes on (`Modifier.DamageAround`); `Delay` and `Duration` count from then.
	 * Status resistance does not shorten it.
	 */
	After: number
	/**
	 * Game time the ticks reach the unit from, those due sooner dealt to nobody: when a bearer on its
	 * way has the unit in reach (`Modifier.DamageAround`). `-Infinity` when they reach it already.
	 */
	ReachFrom: number
	/** Fraction of its own raw damage a tick gains for each second since the ticks were laid. */
	Growth: number
	/**
	 * Seconds between bursts of `OfLost` damage, the first that long after the ticks are laid;
	 * 0 for none. A burst lands before the tick due with it.
	 */
	BurstEvery: number
	/**
	 * Raw damage a burst (`BurstEvery`) deals for each point of health the unit lost since the
	 * ticks were laid (`HealthLaid`), less what it regenerates meanwhile; none while it has lost
	 * none.
	 */
	OfLost: number
	/**
	 * The unit's health as the ticks were laid, which bursts (`OfLost`) count the loss from;
	 * `NaN` to count from its health as `Deal` begins.
	 */
	HealthLaid: number
	/**
	 * Raw damage of each tick in turn from the first, in place of `Flat` and its rise; a tick
	 * past the list, or of 0, is not dealt. `undefined` while every tick deals `Flat`.
	 */
	Amounts: Nullable<readonly number[]>
	/**
	 * The gate the server deals the ticks through, in place of `Delay`: when each lands, `Interval`
	 * being the gate's (`GatedTicks`: Firefly's burn, Rot's). `undefined` while they keep one pace.
	 */
	Gated: Nullable<GatedTicks>
	/**
	 * Seconds each tick stuns the unit it lands on, before the unit's status resistance and none on
	 * one immune to debuffs then: noted with the tick (`DamageHits.Stuns`). 0 for most.
	 */
	Stuns: number
	/**
	 * Whether the ticks count from the moment each unit comes into the area rather than from the
	 * field's own start (`WhileInArea`): the burn a field lays on a unit ticks on time of its own.
	 */
	FromEntry: boolean
	/**
	 * Whether the ticks take health off the unit with no amplification, reduction or shield
	 * counted, each rounded up. They reach an ally of the ability's owner too, the unit is never
	 * taken to dispel them (`KeptUntil`), and they are not noted in `Hits`.
	 */
	Removal: boolean
	/**
	 * Whether a `Removal` sets the unit's health instead: each tick as it is, not rounded, and
	 * never below 1 health, so it never kills.
	 */
	SetsHealth: boolean
	/**
	 * Whether the ticks, amplified and reduced as any other, leave the unit 1 health at least
	 * (`DamageHits.Spares`): Poison Nova's.
	 */
	Spares: boolean
	/**
	 * Blows landing together in each tick, 1 by default: each of the tick's raw damage, through
	 * the target's reductions and shields on its own.
	 */
	Volley: number
	/** Where the latest `Deal` notes each hit it counts, when given (`Ability.DamageUntil`). */
	Hits: Nullable<DamageHits>
	/**
	 * The target's shields each tick of `Deal` goes through, as the blows before left them, when
	 * given: a tick they take whole leaves the next its turn (`ShieldLedger`).
	 */
	Shields: Nullable<ShieldLedger>
	/** The ticks' damage type when it is not the ability's - Cinder Brew's ignite, magical. */
	DamageType: Nullable<DAMAGE_TYPES>
	/** Game time the last tick the latest `Deal` counted is due; `-Infinity` when it counted none. */
	LastAt: number
	/** No ticks: what an ability with no damage over time leaves it. */
	Reset(): this
	/**
	 * A second rule of the same cast, handed out from nothing (`Reset`) for the ability to fill
	 * beside this one (`Ability.BesideOverTime`) - Firestorm's burn beside its waves.
	 */
	Beside(): DamageTicks
	/**
	 * Game time until which `target` surely keeps the ticks `ability` laid on it at game time `laid`:
	 * to their end, unless it is a hero that may dispel them (`Ability.IsDispellable`) - then only
	 * while it can neither cast nor use an item (`Unit.LostUntil`), and `held` seconds after they
	 * are laid at least: the disable of the cast laying them; an area's also while the unit cannot
	 * walk out of it (`Unit.ImmobileUntil`), laid anew all along.
	 */
	KeptUntil(ability: Ability, target: Unit, laid: number, held?: number): number
	/**
	 * Damage the ticks of `ability` laid on `target` at game time `start` and ending at game time
	 * `end` deal it after game time `from` and by game time `until`, `Final` among them. Each tick
	 * meets the health the ones before left and, but for a `Removal`, goes through `DamageOf` and
	 * `Shields`. Counting stops at a tick that kills, unless `Hits` are read `Apart`, and, with no
	 * end to count to, after `idleMost` ticks that deal nothing in a row, or that many in all for
	 * `Apart`. 0 at a unit that is no enemy of the ability's owner, unless a `Removal`.
	 * @param strength The roll, the lowest by default.
	 * @param kept Game time after which nothing due counts (`KeptUntil`).
	 */
	Deal(ability: Ability, target: Unit, start: number, end: number, from: number, until: number, strength?: ATTACK_DAMAGE_STRENGTH, kept?: number): number
	/**
	 * Game time the next of the ticks of `ability` laid on `target` at game time `start`, ending at
	 * game time `end`, lands after game time `from` at the roll `strength`: as soon as it may by
	 * default - one landing at `Random`, the next that may. `Infinity` when none does, or at a unit
	 * that is no enemy of the ability's owner.
	 */
	NextAt(ability: Ability, target: Unit, start: number, end: number, from: number, strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * Seconds the ticks laid at game time `start` run off their rule, as one seen landing at game
	 * time `at` tells: a server tick later or sooner, when it landed that far from the one due
	 * nearest - the server runs a tick late when its time rounds past the tick it is due on, and
	 * those it re-arms from then follow; 0 for one on time, one farther off, or a rule of one tick.
	 */
	LagAt(start: number, at: number): number
	/**
	 * Makes ticks laid anew at game time `start` keep the time of the ones first laid at game time
	 * `origin` - a renewal that does not move them, Mage Slayer's: the first after `start` comes
	 * as theirs would. None of it for `origin` not before `start`.
	 */
	KeepTime(origin: number, start: number): void
	/**
	 * Fills it with shares landing on one row of ticks `interval` seconds apart, laid at game time
	 * `start`: share `i` deals `shares[i]` on each of `count` ticks from game time `firsts[i]`,
	 * and each tick deals the shares due then (`Amounts`, written into `amounts`). Sets
	 * `Interval`, `Delay`, `Count`, `Duration` and `AtEnd`. Whether any tick is due.
	 */
	Shares(firsts: readonly number[], shares: readonly number[], count: number, interval: number, start: number, amounts: number[]): boolean
}
