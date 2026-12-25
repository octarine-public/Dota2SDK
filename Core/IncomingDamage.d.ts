// AUTO-GENERATED - do not edit.
/** One blow on its way to a unit: who deals it, how much lands and when. */
declare class IncomingDamageEntry {
	/** Index of the unit dealing the damage: the attacker of the `entity_hurt` event that settles it. */
	public readonly Source: number
	/** Damage the blow lands at its lowest roll, the target's armor, resistances and blocks already taken off. */
	public Damage: number
	/** Game time the damage lands. */
	public LandsAt: number
	/** Whether a projectile carries it; a swing without one lands at its attack point. */
	public HasProjectile: boolean
	/** The same blow at its highest roll; equal to `Damage` for anything that does not roll. */
	public MaxDamage: number
	/**
	 * What the blow lands on average: the source's own average roll, which weighs a chance to
	 * block by that chance - not the middle of the lowest and highest rolls, which holds only
	 * for an even chance. Equal to `Damage` for anything that does not roll.
	 */
	public AvgDamage: number
	/** Whether an attack, a swing or its projectile, deals it: attack immunity keeps it off. */
	public IsAttack: boolean
	/**
	 * A blow from `Source` landing `Damage` at the game time `LandsAt`; `MaxDamage` and `AvgDamage`
	 * are `Damage` and `IsAttack` is false unless given.
	 */
	constructor(
	/** Index of the unit dealing the damage: the attacker of the `entity_hurt` event that settles it. */
	Source: number, 
	/** Damage the blow lands at its lowest roll, the target's armor, resistances and blocks already taken off. */
	Damage: number, 
	/** Game time the damage lands. */
	LandsAt: number, 
	/** Whether a projectile carries it; a swing without one lands at its attack point. */
	HasProjectile: boolean, 
	/** The same blow at its highest roll; equal to `Damage` for anything that does not roll. */
	MaxDamage?: number, 
	/**
	 * What the blow lands on average: the source's own average roll, which weighs a chance to
	 * block by that chance - not the middle of the lowest and highest rolls, which holds only
	 * for an even chance. Equal to `Damage` for anything that does not roll.
	 */
	AvgDamage?: number, 
	/** Whether an attack, a swing or its projectile, deals it: attack immunity keeps it off. */
	IsAttack?: boolean)
	/**
	 * Seconds it holds the unit it lands on, its status resistance off them already: a bash
	 * (`Unit.SwingStun`); 0 for none.
	 */
	public Stuns: number
	/**
	 * The blow at its lowest roll with the target's shields left out (its barriers and the block of
	 * each hit, `ShieldLedger`), for a reckoning that spends them blow by blow itself
	 * (`UnshieldedAt`); `NaN` when the blow does not tell, and then it counts as it lands.
	 */
	public UnshieldedDamage: number
	/** `UnshieldedDamage` at the highest roll; `NaN` when the blow does not tell. */
	public UnshieldedMax: number
	/** `UnshieldedDamage` at the average roll; `NaN` when the blow does not tell. */
	public UnshieldedAvg: number
	/**
	 * The kind of damage it deals, as the target's shields and resistances read it: an attack's, a
	 * spell's; `NONE` for one that does not tell.
	 */
	public DamageType: DAMAGE_TYPES
	/**
	 * Game time it may land at the soonest: a swing not begun may play a quicker attack animation
	 * than its last (`Unit.NextSwings`), a hero may stop walking from a projectile; -Infinity for
	 * `LandsAt` itself (`Soonest`).
	 */
	public EarliestAt: number
	/**
	 * Index of the ability the game names for the blow as it lands, when that is known beforehand:
	 * only the hurt it names settles the blow (`IncomingDamage.Landed`). -1 for a blow not told
	 * apart so.
	 */
	public Inflictor: number
	/**
	 * Game time a swing lets go of its blow: its attack point, which a target faded out of the
	 * attacker's sight by then escapes (`IRescue.UnseenFrom`). -Infinity for a blow on its way.
	 */
	public ReleasesAt: number
	/** Game time the attack that deals it started; `-Infinity` for a blow that does not tell. */
	public StartsAt: number
	/**
	 * Damage of the blow at its highest roll before the target takes anything off; `NaN` when the
	 * blow does not tell.
	 */
	public Raw: number
	/**
	 * The target's armor the blow was read at: once that armor is another, so is the blow
	 * (`Rescale`). `NaN` for a blow armor cuts nothing of and one that does not tell.
	 */
	public Armor: number
	/**
	 * How much more a spell's projectile deals at the highest roll for a point of health more on the
	 * target as it lands than `AtHealth` (Laser with Aghanim's Scepter); 0 for one its health does not
	 * set.
	 */
	public PerHealth: number
	/** The target's health a spell's projectile was reckoned at; 0 for a blow that does not tell. */
	public AtHealth: number
	/**
	 * Whether it is damage reflected (Blade Mail's, Retaliate's): nothing reflects it again, and
	 * what is set off by a hit leaves it out.
	 */
	public Reflected: boolean
	/** Whether it leaves the target 1 health at least (`Ability.BlowSpares`). */
	public Spares: boolean
	/**
	 * Whether the target's block of one blow before its resistances (Infused Raindrop) is counted on
	 * it: another blow lands without (`ShieldLedger.OnceSpent`).
	 */
	public SpendsOnce: boolean
	/**
	 * The attack it was launched beside (`Modifier.AttackRepeatRule`), still waiting for a projectile
	 * of its own if it has one; none for an attack itself.
	 */
	public RepeatOf: Nullable<IncomingDamageEntry>
	/** The game time it may land at the soonest (`EarliestAt`), `LandsAt` unless told. */
	public get Soonest(): number
	/** Orders blows by the time they land (`LandsAt`). */
	public static ByLanding(a: IncomingDamageEntry, b: IncomingDamageEntry): number
	/**
	 * What the blow lands at the roll `strength`: the lowest by default, which is the only
	 * number a decision of one's own has to hold against.
	 */
	public At(strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * What the blow lands at the roll `strength` with the target's shields left out
	 * (`UnshieldedDamage`): of it the shields take what a reckoning spending them blow by blow
	 * finds left (`ShieldLedger.Take`).
	 * @example
	 * const bare = blow.UnshieldedAt(strength)
	 * const lands = bare - ledger.Take(bare - blow.At(strength), blow.DamageType, blow.LandsAt)
	 */
	public UnshieldedAt(strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * Has the blow land `share` times what it did at each roll, what the target's shields take of it
	 * kept (`UnshieldedAt`): the target's armor is another than it was read at.
	 */
	public Rescale(share: number): void
	/** Notes what it lands with the target's shields left out at each roll, and as what kind of damage. */
	public Unshield(damage: number, maxDamage: number, avgDamage: number, type: DAMAGE_TYPES): this
}
/**
 * The blows on their way to one unit: attack swings past their start, attack and spell
 * projectiles in flight. `Before` sums what lands by a moment, which is what `HealthAt` takes
 * off the health. Entries settle on the `entity_hurt` event of their source and expire shortly
 * after their landing time when nothing confirms them, such as a missed attack.
 */
declare class IncomingDamage {
	/**
	 * Seconds sooner than its delay tells that the second blow of an attack launched twice may
	 * land (`Repeat`): its projectile leaves another spot of the unit and flies its own way. It
	 * may land a server tick later than told as well.
	 */
	public static readonly RepeatSooner = 0.1
	/**
	 * Share of an attack's damage a hurt named by an ability may be off it and still be that attack
	 * (`Landed`): the target's armor may change between the two.
	 */
	public static readonly AttackOff = 0.3
	/** The blows on their way, in the order they were registered, not by landing time. */
	public readonly Entries: IncomingDamageEntry[]
	/**
	 * Damage landing by the game time `time`, the blows of the source `except` left out: the
	 * asker's own. Every blow counts at the roll `strength`, the lowest by default; the average
	 * is what tells whether someone else's blows bring the target down first.
	 */
	public Before(time: number, except?: number, strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * The attacks landing after the game time `from` and by `to`, at the roll `strength`: what an
	 * attack immunity standing over that stretch keeps off.
	 */
	public AttacksBetween(from: number, to: number, strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * The attacks landing by the game time `to` that `rescue` keeps off, at the roll `strength`,
	 * each counted once: those landing while its attack immunity stands (`AttacksOffFrom`) and the
	 * swings letting go of their blow while its invisibility stands (`UnseenFrom`).
	 */
	public AttacksKeptOff(rescue: IRescue, to: number, strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * Registers a blow at its lowest, highest and average roll, an attack's or not; an attack's
	 * takes the place of the swing of the same source still waiting for its projectile (`Swing`).
	 * A swing begun anew takes along the blows the one before would have launched beside it.
	 */
	public Add(source: number, damage: number, landsAt: number, hasProjectile: boolean, maxDamage?: number, avgDamage?: number, isAttack?: boolean): IncomingDamageEntry
	/**
	 * Registers one more blow of the attack `swing`, landing `delay` seconds after it and dealing
	 * the share `share` of it at each roll, all of it by default, which the game names by the ability
	 * with the index `inflictor`: Double Trouble's second attack. It waits for a projectile of its
	 * own as a swing does (`Launch`), and until then may land sooner by `RepeatSooner`.
	 */
	public Repeat(swing: IncomingDamageEntry, delay: number, inflictor: number, share?: number): IncomingDamageEntry
	/**
	 * The projectile of the blow `entry`, launched beside an attack (`Repeat`), left: it lands at the
	 * game time `landsAt`, dealing what it was told to.
	 */
	public Launch(entry: IncomingDamageEntry, landsAt: number): void
	/** The blow from `source` that has no projectile yet: the swing a projectile is about to leave. */
	public Pending(source: number): Nullable<IncomingDamageEntry>
	/**
	 * The attack from `source` waiting for its projectile that is due to leave nearest to now, one
	 * launched beside another among them: whose projectile the one that left now is.
	 */
	public Launching(source: number): Nullable<IncomingDamageEntry>
	/**
	 * The swing from `source` that has not launched its projectile yet, those launched beside an
	 * attack left out (`IncomingDamageEntry.RepeatOf`).
	 */
	public Swing(source: number): Nullable<IncomingDamageEntry>
	/**
	 * The attacks from `source` landing before its swing `swing`, itself and those launched beside it
	 * left out; every attack from it without one.
	 */
	public AttacksAhead(source: number, swing?: IncomingDamageEntry): number
	/**
	 * Drops the swing from `source` that never reached its attack point and the blows it would have
	 * launched beside it; those launched beside an attack before it stay.
	 */
	public Cancel(source: number): void
	/** Drops the blow `entry`; whether it was on its way. */
	public Drop(entry: IncomingDamageEntry): boolean
	/** Drops the projectile blow from `source` that will not land any more. */
	public Dodged(source: number): void
	/**
	 * Settles the earliest blow from `source` of its kind, which the game just dealt: an attack
	 * (`IsAttack`) when `attack`, else a spell's. The SDK sets `attack` for damage the game reports
	 * with no ability behind it, so the damage of a spell or an attack's proc dealt beside an
	 * attack, such as a Poison Attack tick, settles no attack still on its way.
	 * @param dueBy With no spell's blow from `source` to settle, its attack due by this game time
	 * settles instead: the game names an ability for the attacks of some units, as a Familiar's.
	 * @param dealt Damage the game told of: such an attack, and one due later than `dueBy`, settles only
	 * by about what it deals (`AttackOff`) - some damage over time comes with no ability named.
	 * @param inflictor Index of the ability the game named: the earliest blow from `source` told
	 * apart by it (`IncomingDamageEntry.Inflictor`) settles first. Another hurt settles one only when
	 * an attack finds no other of its own and that one is an attack due by `dueBy`; -1 for a spell's
	 * hurt of no known ability settles the earliest spell's.
	 */
	public Landed(source: number, attack?: boolean, dueBy?: number, inflictor?: number, dealt?: number): void
	/**
	 * Drops the blows the game never confirmed within `grace` seconds after their landing time, and a
	 * swing whose projectile has not left by that time at once: it would still have to fly.
	 */
	public Prune(now: number, grace: number): void
	/** Drops every blow on its way. */
	public Clear(): void
}
