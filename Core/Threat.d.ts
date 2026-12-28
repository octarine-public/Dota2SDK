// AUTO-GENERATED - do not edit.
/** What a threat needs from the ability behind it. */
interface IThreatAbility {
	/** The ability's entity index: the inflictor the game's `entity_hurt` names for its damage. */
	readonly Index: number
	/** The ability's class name in the game's data, such as `pudge_meat_hook`. */
	readonly Name: string
	/** What type of damage it deals (`Ability.DamageType`). */
	readonly DamageType: DAMAGE_TYPES
	/**
	 * Whether its blow is counted elsewhere already, among what the enemies are set off to deal
	 * (`Unit.TriggeredBlows`) or the ticks on the unit: `Threat.HitsOn` leaves it out. Left out by
	 * one that is not.
	 */
	readonly CountedElsewhere?: boolean
	/**
	 * The unit states the effect puts on the units it hits, as a `modifierstate` mask - not the
	 * ones its caster takes on itself: Supernova's egg hides Phoenix, its burst stuns.
	 */
	readonly HitUnitState: bigint
	/**
	 * Whether the unit states of a cast at a unit come as the cast gets to it, its blow only
	 * later: Reaper's Scythe, Astral Imprisonment (`Threat.HoldsFrom`).
	 */
	readonly HoldsAtOnce: boolean
	/** Seconds it hurts the unit it takes before the states it lays on it come: Supernova's sun; 0 for most. */
	readonly HurtsBefore: number
	/**
	 * Seconds its blow lands after the effect gets to a unit, its unit states on that from then:
	 * Burrowstrike hurts as the unit comes down from the toss; 0 for most.
	 */
	readonly BlowLag: number
	/** Whether the effect goes through spell immunity, so a Black King Bar does not answer it. */
	readonly CanHitSpellImmuneEnemy: boolean
	/** The unit states that keep the whole effect off a unit as it lands (`Ability.KeptOffBy`). */
	readonly KeptOffBy: bigint
	/** The dispel it lays on a unit it strikes before the rest of it lands (`Ability.DispelsFirst`); none for most. */
	readonly DispelsFirst: SPELL_DISPELLABLE_TYPES
	/** Whether the effect comes as an attack: none of it lands on a unit immune to attacks. */
	readonly IsAttack: boolean
	/** Whether what it deals is an attack to the game though its cast is none (`Ability.StrikesAsAttack`). */
	readonly StrikesAsAttack: boolean
	/** Whether its blow lands though the attack that carries it fails (`Ability.StrikesOnMiss`). */
	readonly StrikesOnMiss: boolean
	/** Whether the effect carries the unit it lands on somewhere: a push, a pull, a swap. */
	readonly MovesTarget: boolean
	/** Seconds `target` is carried off (`MovesTarget`); none for an instant swap and for an effect that moves no one. */
	MovesTargetFor(target: IPredictionTarget): number
	/** Whether the effect sets the unit it lands on down where it stood before: Glimpse. */
	readonly SetsBack: boolean
	/** Seconds the unit states of the effect hold `target`, its status resistance weighed. */
	GetAppliedDuration(target: IPredictionTarget): number
	/** Seconds from its landing on `target` that nothing heals that unit (`Ability.StopsHealingFor`); 0 for most. */
	StopsHealingFor(target: IPredictionTarget): number
	/**
	 * What a unit beside the one the effect is bound to takes of it, when that is not the same: the
	 * stuns of Pulverize's slams rather than its hold; `undefined` for an effect that is.
	 */
	readonly Beside: Nullable<IThreatAbility>
	/**
	 * Adds to `out` what the effect does to `victim` once `threat`, a projectile of it, has landed on
	 * another unit: its next jump, its splinters (`Ability.OnwardBlows`).
	 */
	OnwardBlows(threat: Threat, victim: IPredictionTarget, horizon: number, out: IncomingDamageEntry[]): void
	/** Seconds the effect stands on the ground once it lands, hurting the units in its area while they stand in it: a field's; none for another. */
	readonly LingersFor: number
	/** How far from its caster its blows may strike by chance past its area (`Ability.StrayReach`); 0 for most. */
	readonly StrayReach: number
	/**
	 * Seconds the effect, once it has landed, goes on taking a unit in its area that a state of
	 * `states` kept it off as it landed (`Ability.StandsFor`): Chronosphere's; none for one that
	 * lands once.
	 */
	StandsFor(states: bigint): number
	/**
	 * Seconds what is cast at a unit of hull `hull` goes on taking it from when it gets to it, a
	 * state keeping it off meanwhile (`Ability.TakesTargetFor`): Snowball's; none for one that
	 * strikes once.
	 */
	TakesTargetFor(hull: number): number
	/** Which units the projectile stops at on its way; `None` for one that flies through everything or has none. */
	readonly CollisionFlags: CollisionFlag
	/** Whose units the projectile collides with. */
	readonly CollisionTeam: CollisionTeam
	/** Whether the ability has `flag` among the flags of what it affects - not ancients, one passes them by. */
	HasTargetFlags(flag: DOTA_UNIT_TARGET_FLAGS): boolean
	/** Whether the projectile hits with a flat front as wide as the effect rather than a round head: a wave reaches a unit when its front line passes it. */
	readonly FlatFront: boolean
	/** Units the hitting front runs ahead of the projectile the game reports; zero for one that hits where it is. */
	readonly FrontLead: number
	/**
	 * Whether the effect landing at the game time `time` gets to `target` at all, its spell block
	 * left out with `pastBlock`. An immunity to debuffs does not keep it off, only its states
	 * (`StatesOnAt`).
	 */
	ReachesAt(target: IPredictionTarget, time: number, pastBlock?: boolean): boolean
	/** Whether the effect at the game time `time` may go at `target`, a spell block or not. */
	TargetsAt(target: IPredictionTarget, time: number): boolean
	/** Whether a cast of it at a unit meets a spell block: Linken's Sphere, Counterspell (`Ability.TriggersSpellBlock`). */
	readonly TriggersSpellBlock: boolean
	/** Whether a cast of it may be aimed at `target` by its side: an enemy of its caster, an ally, as its target team says. */
	MayAimAt(target: IPredictionTarget): boolean
	/** The radius of the area its effect lands on; none for one that lands on its unit alone. */
	readonly Radius: number
	/**
	 * The radius round the unit it is cast at within which its effect lands on its caster's other
	 * enemies too, as it lands on that unit - Storm Hammer's stun; none for one that lands on its
	 * unit alone or jumps on from it.
	 */
	readonly SplashRadius: number
	/** Whether a projectile of it, dodged, still lays its area where the unit it flew at stood: Storm Hammer (`Ability.LandsDodged`). */
	readonly LandsDodged: boolean
	/** How far from where a projectile of it comes down, once dodged, it still takes a unit (`Ability.DodgedReach`). */
	readonly DodgedReach: number
	/**
	 * The farthest `target`'s middle may get from the caster's while a cast at it is in its cast
	 * point; farther, the cast breaks off.
	 */
	BreakRangeOf(target: IPredictionTarget): number
	/** The unit states the effect landing at the game time `time` puts on `target`; none on one immune to its debuffs then. */
	StatesOnAt(target: IPredictionTarget, time: number): bigint
	/** Whether a dispel of strength `dispel` (`Ability.DispelsCaster`) takes off what the effect lays on the units it hits. */
	DispelledBy(dispel: SPELL_DISPELLABLE_TYPES): boolean
	/**
	 * Damage the effect deals `target` as it lands, after its armor, resistances, amplification and
	 * blocks; the damage over time it lays comes on top (`DamageUntil`).
	 */
	GetDamage(target: IPredictionTarget): number
	/**
	 * Seconds within which one wave of its projectiles is launched, when each tick of its damage
	 * over time flies as a wave of its own, a unit taking one of a wave; 0 for the rest.
	 */
	readonly WaveSpan: number
	/**
	 * The damage it deals `target` within `seconds` after it lands at game time `landsAt`, its damage
	 * over time with its blow, at the roll `strength`, through `shields` when given: at the health
	 * `health` then, from the point `from`, as the hop `hop` of an effect that jumps; each hit into
	 * `hits`, when given.
	 */
	DamageUntil(target: IPredictionTarget, seconds: number, landsAt?: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, health?: number, from?: Vector3, hits?: DamageHits, hop?: number): number
	/**
	 * The damage the ticks of a cast that landed on `target` at game time `landsAt` deal after game
	 * time `from` and by game time `until`, its blow in already: at the roll `strength`, through
	 * `shields` when given, each into `hits`, when given.
	 */
	TicksUntil(target: IPredictionTarget, landsAt: number, from: number, until: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, hits?: DamageHits): number
	/**
	 * The damage its field (`LingersFor`) standing since game time `since` deals `target` inside it
	 * from now until game time `until`: the ticks due by then, at the roll `strength`, through
	 * `shields` when given - of the damage type `type` alone, each into `hits`, only those after
	 * game time `from`, when given.
	 */
	FieldDamageUntil(target: IPredictionTarget, since: number, until: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, type?: DAMAGE_TYPES, hits?: DamageHits, from?: number): number
	/**
	 * Game time the last tick of its field standing since game time `since` is due at `target`
	 * inside it, of those `FieldDamageUntil` counts at the roll `strength`; `-Infinity` for none.
	 */
	FieldDamageEndsAt(target: IPredictionTarget, since: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger): number
	/**
	 * Game time the next tick of its field standing since game time `since` may land on `target`
	 * inside it after game time `from`; `Infinity` for none.
	 */
	NextFieldTickAt(target: IPredictionTarget, since: number, from?: number): number
	/**
	 * Seconds the ticks of its field standing since game time `since` run off their rule, as one
	 * seen landing at game time `at` tells; 0 for one on time.
	 */
	FieldLagAt(since: number, at: number): number
}
/**
 * How a threat still being aimed reaches units: a cast in progress can turn to anyone within
 * reach before it goes off, so until then the aim, not the shape, says who is threatened.
 */
interface IThreatAim {
	/** Whether the effect is aimed at a unit and lands on it wherever it goes, a cast at a unit: no spot on the ground escapes it. */
	readonly Bound: boolean
	/**
	 * Whether it is `unit` the effect is aimed at (`Bound`) - not one it only reaches inside the area
	 * it lays round another, which a spot out of that area escapes.
	 */
	BoundTo(unit: IPredictionTarget): boolean
	/** Game time the cast goes off, its cast point over; `-Infinity` for an effect already on its way. */
	readonly GoesOffAt: number
	/**
	 * Seconds the effect lands after it gets to the unit it is cast at: a cast at a unit still in
	 * its cast point lays its effect its activation after it goes off and flies there - Laguna
	 * Blade's damage 0.25 s on; none for the rest.
	 */
	readonly LandsAfter: number
	/** Game time the effect reaches `unit` if aimed at it; `Infinity` when it cannot be, `undefined` once the aim is settled and the shape decides. */
	ImpactTime(unit: IPredictionTarget, horizon: number): Nullable<number>
	/**
	 * Game time what the cast throws at `unit` catches it carried along `motion`, by the game time
	 * `until`; `undefined` for one not at `unit` or that throws nothing. Left out by an aim no cast
	 * at a unit makes.
	 */
	CatchesAt?(unit: IPredictionTarget, motion: Motion, until: number): Nullable<number>
	/**
	 * Whether what the cast, or the swing, throws at `unit` is in flight at it at the game time `at`,
	 * as a projectile a dodge takes off. Left out by an aim no cast at a unit makes.
	 */
	FliesAt?(unit: IPredictionTarget, at: number): boolean
	/** Whether a unit of hull `hull` standing at `position` is inside the effect aimed at `unit`; `undefined` once the aim is settled. */
	Covers(unit: IPredictionTarget, position: Vector3, hull: number): Nullable<boolean>
	/**
	 * Which hop of an effect that jumps (`Ability.JumpCount`) gets to `unit` at its impact: 1 for
	 * the first, 0 for the unit it is cast at. Left out by an aim whose effect does not jump.
	 */
	HopOn?(unit: IPredictionTarget): number
	/**
	 * The last game time the effect may land on `unit` after its impact (`Threat.LandsUntil`). Left
	 * out by an aim whose impact is one moment.
	 */
	LandsUntil?(unit: IPredictionTarget): number
}
/** A projectile homing on the unit a threat is bound to (`TrackingSign`). */
interface IThreatHoming {
	/** Game time it reaches the spot its unit stands at from the game time `at`, walking until then. */
	ReachesAt(at: number): number
	/** Game time it catches its unit carried along `motion`, by the game time `until`; `Infinity` past it. */
	CatchesAt(motion: Motion, until: number): number
}
/**
 * One effect on its way: an ability, the unit casting it, and the shape it covers over time
 * from the moment the threat was seen. Everything a unit asks about it comes from the shape
 * timeline the ability also casts by, so the volume to dodge is the volume to hit. A threat
 * bound to a unit lands on that unit wherever it goes and is answered with a counter, never by
 * walking.
 */
declare class Threat {
	/**
	 * What the SDK saw the effect through: a cast, a projectile, a spawned unit, a particle, a
	 * modifier or an attack swing.
	 */
	public readonly Kind: EThreatKind
	/** The ability whose effect it is. */
	public readonly Ability: IThreatAbility
	/** The unit the effect comes from: its caster, or the source of the projectile or swing. */
	public readonly Caster: IPredictionTarget
	/** The covered shape over time, in seconds from `Created`. */
	public Shape: IShapeTimeline
	/** Game time the shape was last laid; the shape counts from it. */
	public Created: number
	/** The unit a homing effect is bound to; `undefined` for one that covers ground. */
	public readonly Target?: IPredictionTarget | undefined
	/**
	 * What the threat came from, by which the SDK finds it among the threats of its `Kind`: a
	 * projectile's id, an entity's index or a modifier's serial number; -1 for none.
	 */
	public readonly Handle: number
	/** The aim of an effect not yet placed; while it answers, it overrides the shape for who is reached and what is covered. */
	public Aim?: IThreatAim | undefined
	/** False once the effect was cancelled, dodged or finished. */
	public IsValid: boolean
	/**
	 * Whether where the effect lands is the SDK's guess: a circle cast at a point, which the game
	 * does not tell until it lands, laid on the unit its caster turns to as the cast point begins;
	 * a cast with no facing (`Ability.RequiresFacing`), aimed at anyone in reach.
	 */
	public Guessed: boolean
	/**
	 * Whether a disjoint dodges it: a tracking projectile the game lets be dodged
	 * (`TrackingProjectile.IsDodgeable`) - Storm Hammer, not Arcane Bolt. An area it lays where it
	 * ends still comes.
	 */
	public Disjointable: boolean
	/** The projectile homing on `Target` it comes as; none for the rest. */
	public Homing?: IThreatHoming
	/**
	 * Whether it comes as a projectile the game launched from a point with no unit throwing it
	 * (`TrackingProjectile.FromPoint`), such as Hairball's goo and a bounce of Paralyzing Cask, or as
	 * one that flew on from the unit it was cast at, such as a jump of Mystic Snake. It is no cast at
	 * its unit, so no spell block takes it.
	 */
	public FromPoint: boolean
	/**
	 * Whether the cast has met the spell block of its unit already and goes on to land on it: the way
	 * back of Glimpse. A block up from then on does not take it.
	 */
	public PastBlock: boolean
	/**
	 * The projectiles launched in one wave with it, itself among them, in the order they were
	 * (`IThreatAbility.WaveSpan`): a unit takes the one that reaches it first. None for the rest.
	 */
	public Wave?: Threat[]
	/** Whether the hold of the effect is already on `Target` and only its ending blow remains. */
	public HoldApplied: boolean
	/**
	 * The one unit a tether holds (`ThreatTether`): the effect gets to it alone, while it stays in
	 * the area, and to no other unit. None for the rest.
	 */
	public Tethered?: IPredictionTarget
	/**
	 * Game time the effect first covered anything, kept while its shape is laid anew (`Relay`): the
	 * moment a field (`Lingers`) came on, which its ticks count from - Scorched Earth's a second
	 * apart from the cast, wherever Doom has walked since.
	 */
	public Since: number
	/**
	 * Seconds after a sweeping effect hurt a unit that it may hurt it again
	 * (`Ability.ChargeStrikesAgainAfter`, `Ability.PassStrikesEvery`); `Infinity` for one that is past
	 * a unit for good.
	 */
	public StrikesAgainAfter: number
	/**
	 * Game time a walk out of the effect has to be over by, where that is sooner than its impact: its
	 * projectile sets out then at where the unit stands (`Ability.ChannelEndsInSalvo`), and past it
	 * none so near gets out of its path. `Infinity` for the rest.
	 */
	public LeaveBy: number
	/** The point its blow comes from, for one weaker the farther a unit is from it: a mine's. None for the rest. */
	public From?: Vector3
	/**
	 * Game time the blow of a cast landed, once only the ticks it still brings are to come
	 * (`Ability.CastTicksFor`): Starstorm's second star. `undefined` before, and for the rest.
	 */
	public TicksSince?: number
	/**
	 * An effect of `Ability` from `Caster` covering `Shape` from the game time `Created`. The SDK
	 * makes them as it sees effects coming (`Kind`); a script reads them from
	 * `PredictionSDK.Threats`.
	 */
	constructor(
	/**
	 * What the SDK saw the effect through: a cast, a projectile, a spawned unit, a particle, a
	 * modifier or an attack swing.
	 */
	Kind: EThreatKind, 
	/** The ability whose effect it is. */
	Ability: IThreatAbility, 
	/** The unit the effect comes from: its caster, or the source of the projectile or swing. */
	Caster: IPredictionTarget, 
	/** The covered shape over time, in seconds from `Created`. */
	Shape: IShapeTimeline, 
	/** Game time the shape was last laid; the shape counts from it. */
	Created: number, 
	/** The unit a homing effect is bound to; `undefined` for one that covers ground. */
	Target?: IPredictionTarget | undefined, 
	/**
	 * What the threat came from, by which the SDK finds it among the threats of its `Kind`: a
	 * projectile's id, an entity's index or a modifier's serial number; -1 for none.
	 */
	Handle?: number, 
	/** The aim of an effect not yet placed; while it answers, it overrides the shape for who is reached and what is covered. */
	Aim?: IThreatAim | undefined)
	/** Game time the effect starts to cover anything. */
	public get Start(): number
	/**
	 * Game time the effect is over; `Infinity` for one that lingers while its sign still follows
	 * it, the moment it was settled at once nothing does (`Settle`).
	 */
	public get End(): number
	/**
	 * Whether the effect is a field standing on the ground, such as Macropyre, Shrapnel or Rot
	 * round Pudge: laid by a unit, a modifier or a particle that stays where it lands, lasting as
	 * long as that stays and hurting the units that stand in it (`IThreatAbility.LingersFor`).
	 */
	public get Lingers(): boolean
	/**
	 * Whether the effect stands on the ground now and takes whoever comes into it for as long as
	 * its sign stays, such as Chronosphere, Black Hole or a field (`Lingers`): laid by a unit, a
	 * modifier or a particle that stays where it landed, already come on and not over. A landing
	 * still to come does not, nor one that is gone as it lands.
	 * @example
	 * const zones = PredictionSDK.Threats.Threats.filter(threat => threat.Stands)
	 */
	public get Stands(): boolean
	/**
	 * Whether the effect is a field (`Lingers`) standing at the game time `now` that `unit`, one of
	 * the other side's, stands in then and that gets to it (`ReachesAt`): its ticks land on the unit
	 * while it stays (`FieldDamageUntil`).
	 * @example
	 * const burning = PredictionSDK.Threats.Fields.some(field => field.Holds(hero))
	 */
	public Holds(unit: IPredictionTarget, now?: number): boolean
	/**
	 * The damage the field deals `unit` standing in it (`Holds`) from now until the game time
	 * `until`: the ticks of its ability's damage over time due by then, counted from the moment it
	 * came on (`Since`), at the roll `strength` (at the lowest, the default, only those due while
	 * the unit cannot walk out), through `shields` when given; of the damage type `type` alone,
	 * each into `hits`, when given. `Unit.DamageOverTimeUntil` counts it among the damage over time
	 * on a unit.
	 * @example
	 * const burnt = field.Holds(hero) ? field.FieldDamageUntil(hero, GameState.RawGameTime + 3) : 0
	 */
	public FieldDamageUntil(unit: IPredictionTarget, until: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, type?: DAMAGE_TYPES, hits?: DamageHits): number
	/**
	 * Game time the last tick of the field is due at `unit` standing in it, of those
	 * `FieldDamageUntil` counts at the roll `strength`; `-Infinity` for none.
	 */
	public FieldDamageEndsAt(unit: IPredictionTarget, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger): number
	/**
	 * Game time the next tick of the field may land on `unit` standing in it after the game time
	 * `from`, now by default; `Infinity` for none.
	 * @example
	 * const quiet = field.NextFieldTickAt(hero) - GameState.RawGameTime
	 */
	public NextFieldTickAt(unit: IPredictionTarget, from?: number): number
	/** Whether the effect is bound to a unit and lands on it wherever it goes: no spot on the ground escapes it. */
	public get Bound(): boolean
	/**
	 * Whether the effect is bound to `unit` itself: homing on it or aimed at it, it lands on it
	 * wherever it goes, and a spell block of its takes it. A unit the effect only reaches inside
	 * the area it lays round another (`IThreatAbility.SplashRadius`), such as a hero beside the one
	 * Storm Hammer flies at, is not: a spot out of that area escapes it, and no spell block takes
	 * it.
	 * @example
	 * const walksOut = !threat.BoundTo(hero) && hero.Escape([threat]) !== undefined
	 */
	public BoundTo(unit: IPredictionTarget): boolean
	/**
	 * Whether the effect landing at the game time `time` gets to `unit` at all
	 * (`IThreatAbility.ReachesAt`). A spell block takes only an effect bound to the unit that bears
	 * it (`BoundTo`): the area one bound to another unit lays round it goes past a block. A tether
	 * gets to the unit it holds alone (`Tethered`).
	 */
	public ReachesAt(unit: IPredictionTarget, time: number): boolean
	/**
	 * Whether a spell block of the unit it is bound to takes it: a cast of an ability that meets
	 * one (`IThreatAbility.TriggersSpellBlock`), not a projectile launched from a point with no
	 * unit throwing it (`FromPoint`), nor a cast past the block already (`PastBlock`).
	 * @example
	 * const blocked = threat.BoundTo(hero) && threat.TriggersSpellBlock && hero.SpellBlockAt(lands)
	 */
	public get TriggersSpellBlock(): boolean
	/**
	 * What `unit` takes of the effect: `Ability`, or for a unit beside the one it is bound to
	 * (`BoundTo`) what those take of it, when that is not the same (`IThreatAbility.Beside`).
	 * `Damage`, `HitsOn`, `StatesOnAt` and `HoldsFrom` tell of it.
	 * @example
	 * const held = threat.AbilityOn(hero).GetAppliedDuration(hero)
	 */
	public AbilityOn(unit: IPredictionTarget): IThreatAbility
	/** The unit states the effect landing at `time` puts on `unit`, or `0n` once its hold is already on `Target`. */
	public StatesOnAt(unit: IPredictionTarget, time: number): bigint
	/**
	 * Game time the cast goes off, its cast point over; `-Infinity` for an effect already on its
	 * way. Before it a cast at a unit breaks off when the unit turns invulnerable or out of reach,
	 * and the caster casts again: a state put up then delays the cast, one up after it dodges it.
	 */
	public get GoesOffAt(): number
	/**
	 * Game time the effect gets to `unit`, looking at most `horizon` seconds ahead - what a spell
	 * block standing then takes (`Unit.SpellBlockAt`): its impact (`ImpactTime`) less what lands
	 * after it (`IThreatAim.LandsAfter`). A Counterspell up as Laguna Blade went off sent it back;
	 * one up after, before its damage, did not.
	 * @example
	 * const blocked = up < threat.MeetsAt(hero, 3) && up + counterspell.MaxDuration > threat.MeetsAt(hero, 3)
	 */
	public MeetsAt(unit: IPredictionTarget, horizon: number): number
	/**
	 * Game time the effect first does something to `unit`, looking at most `horizon` seconds ahead: as
	 * it gets to the unit (`MeetsAt`) for one that holds it from then and strikes later
	 * (`IThreatAbility.HoldsAtOnce`: Reaper's Scythe), its blow (`ImpactTime`) once it holds it already
	 * or for any other. The unit's own answer has to be up by then: held, it casts nothing.
	 * @example
	 * const inTime = hero.ResponseTime(manta) < threat.TakesFrom(hero, PredictionSDK.Tuning.ThreatHorizon)
	 */
	public TakesFrom(unit: IPredictionTarget, horizon: number): number
	/**
	 * Game time the unit states of the effect take hold of `unit`, looking at most `horizon` seconds
	 * ahead: as it gets to the unit (`MeetsAt`) for one that holds first and strikes later
	 * (`IThreatAbility.HoldsAtOnce`), maybe behind now; with the next tick of a field that ticks, the
	 * unit standing in it (`Holds`); else at its impact (`ImpactTime`).
	 * @example
	 * const free = threat.HoldsFrom(hero, 3) - GameState.RawGameTime
	 */
	public HoldsFrom(unit: IPredictionTarget, horizon: number): number
	/** Whether the effect goes through spell immunity, so a Black King Bar does not answer it. */
	public get PiercesImmunity(): boolean
	/** The area covered at the game time `time`; `undefined` outside the threat's window. */
	public ShapeAt(time: number): Nullable<IShape2D>
	/** The area that harms at the game time `time`, a projectile's head rather than its trail; `undefined` outside the threat's window. */
	public ActiveAt(time: number): Nullable<IShape2D>
	/**
	 * Game time the effect as it is laid first harms a unit of hull `hull` standing at `position`
	 * (`IShapeTimeline.ReachTime`), one gone by included; `Infinity` for a spot it never reaches. A
	 * landing that is over the instant it comes has its time here, where asking for its area at that
	 * very time (`ActiveAt`) misses it by the rounding of the game time. Of an effect that strikes
	 * again and again, its first strike there no sooner than the game time `from`.
	 * @example
	 * const struck = threat.ReachesSpotAt(spot, hero.HullRadius) > GameState.RawGameTime
	 */
	public ReachesSpotAt(position: Vector3, hull?: number, from?: number): number
	/**
	 * Ends an effect with no end of its own at the later of its landing and the game time `now`,
	 * so it leaves the store; the SDK calls it once nothing follows the effect any more. An effect
	 * that has an end, or was settled before, stays as it is.
	 */
	public Settle(now: number): void
	/** Whether a unit of hull `hull` standing at `position` is harmed by the threat at the game time `time`. */
	public Contains(position: Vector3, time: number, hull?: number): boolean
	/**
	 * Whether a unit of hull `hull` standing at `position` is inside anything the threat covers
	 * over its whole life: the full path of a projectile, the area of a landing effect; for an
	 * effect still being aimed, the effect aimed at `unit`. A tether covers nothing for a unit it
	 * does not hold (`Tethered`).
	 */
	public Covers(position: Vector3, hull?: number, unit?: IPredictionTarget): boolean
	/**
	 * How far along the straight walk from `from` to `to` a unit of hull `hull` first stands inside
	 * what the effect covers over its whole life, as it is laid: 0 for a walk that begins inside,
	 * `Infinity` for one clear of it all the way, and for a walk or a shape that is not finite.
	 * @example
	 * const enters = hole.EntersAfter(hero.Position, spot, hero.HullRadius)
	 * const stop = Number.isFinite(enters) ? hero.Position.Extend2D(spot, Math.max(enters - 50, 0)) : spot
	 */
	public EntersAfter(from: Vector3, to: Vector3, hull?: number): number
	/**
	 * Game time the effect first reaches `unit` walking its predicted path, looking at most
	 * `horizon` seconds ahead - or till the end of a tether that takes the unit only then (`Tethered`);
	 * `Infinity` when it never does. A bound effect lands on its unit when it arrives, then on the units inside
	 * the area it lays round it (`Splashes`), and on nobody else, nor on them once it has landed; a sweeping effect
	 * that already hurt the unit is past it, for `StrikesAgainAfter` seconds, and of the projectiles of one wave
	 * (`Wave`) only the first to reach the unit does.
	 */
	public ImpactTime(unit: IPredictionTarget, horizon: number): number
	/**
	 * Whether the effect landing on `centre` at the game time `lands` lands on `unit` too, another
	 * unit its caster may hurt: one inside the area it lays round `centre` then
	 * (`IThreatAbility.SplashRadius`), each taken where it is expected to be - Storm Hammer stuns
	 * the heroes beside the one it flies at. Not when a spell block of `centre` takes the effect
	 * whole.
	 */
	public Splashes(centre: IPredictionTarget, unit: IPredictionTarget, lands: number): boolean
	/**
	 * Whether a dodge of `unit` (`Ability.Disjoints`) at the game time `at` takes the effect off it: a
	 * projectile homing on it the game lets be dodged (`Disjointable`), or a spell cast at it that will
	 * be such a projectile in flight by then - a dodge with a cast point of its own is begun in the
	 * enemy's.
	 * @example
	 * const dodged = threat.DodgedAt(hero, hero.DodgeTime(blink))
	 */
	public DodgedAt(unit: IPredictionTarget, at: number): boolean
	/**
	 * Game time the effect lands on `unit` if the unit disjoints it at the game time `at`
	 * (`Disjointable`): a projectile homing on it flies on to where the unit stood then and lays
	 * its area there, as Storm Hammer's stun does. Any other effect as it takes the unit (`TakesFrom`).
	 * @example
	 * const lands = threat.ImpactDodgedAt(hero, hero.ResponseTime(manta), PredictionSDK.Tuning.ThreatHorizon)
	 */
	public ImpactDodgedAt(unit: IPredictionTarget, at: number, horizon: number): number
	/**
	 * Game time the effect lands on `unit` carried along `motion`, looking at most `horizon` seconds
	 * ahead: a projectile homing on it, flying or still to be thrown, goes after it - it meets a dash
	 * toward it early and lands past the end of one away. For any other effect as it takes the unit
	 * (`TakesFrom`).
	 * @example
	 * const follows = threat.ImpactCarried(hero, dash, PredictionSDK.Tuning.ThreatHorizon) > dash.EndTime
	 */
	public ImpactCarried(unit: IPredictionTarget, motion: Motion, horizon: number): number
	/**
	 * The last game time the effect may land on `unit` after reaching it (`ImpactTime`), looking at
	 * most `horizon` seconds ahead. For an unbound effect that passes each unit once
	 * (`IShapeTimeline.Passes`), the last tick its head still covers the unit's predicted path, so
	 * a unit it could not hurt as it arrived, an invulnerable one, is hurt as soon as it can be
	 * meanwhile; for what a channel is about to send after the heroes, its landing on one far off;
	 * for any other, its impact. `Infinity` when it never reaches the unit.
	 * @example
	 * const covered = up <= threat.ImpactTime(hero, 3) && up + lasts >= threat.LandsUntil(hero, 3)
	 */
	public LandsUntil(unit: IPredictionTarget, horizon: number): number
	/**
	 * The last game time the effect may still take `unit`, which a state of `states` kept it off as
	 * it arrived (`ImpactTime`): `LandsUntil`, as deep behind its edge as a wave takes a unit
	 * (`WaveShapeTimeline.TakesAt`; its impact for one of no depth, a bolt of its own at each), for
	 * as long as an effect that goes on taking units stands (`IThreatAbility.StandsFor`) and as one
	 * at `unit` rolls over it (`IThreatAbility.TakesTargetFor`). With `at`, for the unit set down there meanwhile: its impact when nothing of it comes there any more.
	 * @example
	 * const through = up + lasts >= wave.TakesUntil(hero, 3, manta.GuardUnitState)
	 */
	public TakesUntil(unit: IPredictionTarget, horizon: number, states: bigint, at?: Vector3): number
	/**
	 * Damage the effect may deal to `unit` after its resistances and blocks: its blow and every tick
	 * of the damage over time it lays, the unit staying in its area and keeping it to the end
	 * (`Ability.DamageUntil` at the highest roll) - through `shields` as other blows left them,
	 * spending them, when given, else through its shields as they stand. A projectile of an ability
	 * whose ticks fly as waves of their own (`IThreatAbility.WaveSpan`) deals its blow alone. Hit by
	 * hit, each at its time, it is `HitsOn`.
	 */
	public Damage(unit: IPredictionTarget, shields?: ShieldLedger): number
	/**
	 * The damage of the effect on `unit` until the game time `until`, hit by hit in landing order
	 * into `out` (cleared first), at the highest roll, through `shields` when given: its blow
	 * (`ImpactTime`, `BlowLag`), the unit at `health` then, now's by default, and the ticks it lays.
	 * Not what others count: a blow of a swing, of a projectile at the one it flies at or told as
	 * `CountedElsewhere` (`IncomingDamage`), a field's ticks on it (`Unit.DamageOverTimeUntil`).
	 * Ticks stop at one that kills the unit now, but not in a list read `DamageHits.Apart`.
	 * @example
	 * const hits = threat.HitsOn(hero, GameState.RawGameTime + 3, undefined, new DamageHits())
	 * for (let i = 0; i < hits.Count; i++) {
	 * 	console.log(hits.Times[i] - GameState.RawGameTime, hits.Dealt[i])
	 * }
	 */
	public HitsOn(unit: IPredictionTarget, until: number, shields: Nullable<ShieldLedger>, out: DamageHits, health?: number): DamageHits
	/**
	 * Marks the effect answered for `unit` by `response` until the game time `until`: a response
	 * to it is on its way or up, and every other reader leaves it to that response meanwhile
	 * (`AnswerFor`). A later answer for the same unit takes its place. `takes` is what of the effect
	 * the response takes off, the rest still to come (`LeftOf`): Blade Mail takes none.
	 * @example
	 * threat.Answer(hero, manta, threat.ImpactTime(hero, PredictionSDK.Tuning.ThreatHorizon))
	 */
	public Answer(unit: IPredictionTarget, response: IThreatAbility, until: number, takes?: EThreatPart): void
	/** What answers the effect for `unit` at the game time `time` (`Answer`); none once its answer has run out. */
	public AnswerFor(unit: IPredictionTarget, time?: number): Nullable<IThreatAbility>
	/**
	 * What of the effect is still to come to `unit` at the game time `time`: the whole of it with no
	 * answer standing then (`AnswerFor`), else the parts its answer does not take off (`Answer`).
	 * @example
	 * const hurts = (threat.LeftOf(hero) & EThreatPart.Damage) !== 0
	 */
	public LeftOf(unit: IPredictionTarget, time?: number): EThreatPart
	/** Whether the effect has hurt `unit`, no sooner than the game time `since`: a unit its damage has reached once. */
	public HasHurt(unit: IPredictionTarget, since?: number): boolean
	/**
	 * Records that the effect hurt the unit with entity index `index`; a sweeping effect is past it
	 * from then on (`StrikesAgainAfter`). A field's tick seen a server tick off its time moves the ones after it as far
	 * (`Since`, `IThreatAbility.FieldLagAt`).
	 */
	public Landed(index: number): void
	/** Counts the units `other` hurt since the game time `since` as hurt by this effect too. */
	public TakeHurts(other: Threat, since: number): void
	/**
	 * Whether the effect, a sweep that has not hurt `unit` yet (`Shape.Passes`), first reaches it
	 * later than `after` seconds from now: a hurt of its ability landing now is another's - the ice
	 * of Dual Breath, its fire a moment behind.
	 */
	public ComesAfter(unit: IPredictionTarget, after: number): boolean
	/** Lays a new shape from the game time `created`: the caster turned, the projectile moved on. */
	public Relay(shape: IShapeTimeline, created: number): void
}
