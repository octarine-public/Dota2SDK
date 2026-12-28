// AUTO-GENERATED - do not edit.
/**
 * One of an ability's effects that hurts on terms of its own: its blow, its ticks and the units it
 * stops at are its own, all else is the ability's (`Of`). The daggers Cogliacci throws as he rides
 * are one. A threat seen through a particle or a projectile declared as the part
 * (`IParticleRoles.Part`, `ProjectilePart`) carries it as its `Threat.Ability`.
 */
declare abstract class AbilityPart<T extends Ability = Ability> implements IThreatAbility {
	/** The ability whose effect it is. */
	public readonly Of: T
	public get Index(): number
	public get Name(): string
	public get DamageType(): DAMAGE_TYPES
	public get HitUnitState(): bigint
	public get CanHitSpellImmuneEnemy(): boolean
	public get KeptOffBy(): bigint
	public get DispelsFirst(): SPELL_DISPELLABLE_TYPES
	public get IsAttack(): boolean
	public get StrikesAsAttack(): boolean
	public get StrikesOnMiss(): boolean
	public get MovesTarget(): boolean
	public MovesTargetFor(target: Unit): number
	public get SetsBack(): boolean
	/**
	 * Seconds its unit states hold `target` (`Ability.GetAppliedDuration`): the ability's own by
	 * default; a part that holds for a length of its own names it through `HoldOn`.
	 */
	public GetAppliedDuration(target: Unit): number
	public StopsHealingFor(target: Unit): number
	/** What a unit beside the one it is bound to takes of it instead: itself, unless a part says else. */
	public get Beside(): Nullable<IThreatAbility>
	public get HoldsAtOnce(): boolean
	public get HurtsBefore(): number
	/** None: a part's blow comes as the part does. */
	public get BlowLag(): number
	public get LingersFor(): number
	/** None: a part strikes in its own area. */
	public get StrayReach(): number
	/** None: a part lands once, unless it says else. */
	public StandsFor(_states: bigint): number
	/** None: a part strikes a unit once. */
	public TakesTargetFor(_hull: number): number
	public get CollisionFlags(): CollisionFlag
	public get CollisionTeam(): CollisionTeam
	public get FlatFront(): boolean
	public get FrontLead(): number
	public get TriggersSpellBlock(): boolean
	public get Radius(): number
	public get SplashRadius(): number
	public get LandsDodged(): boolean
	public get DodgedReach(): number
	public get WaveSpan(): number
	public HasTargetFlags(flag: DOTA_UNIT_TARGET_FLAGS): boolean
	/** Where the part may go (`TargetsAt`) and its ability gets to. */
	public ReachesAt(target: Unit, time: number, pastBlock?: boolean): boolean
	public TargetsAt(target: Unit, time: number): boolean
	public MayAimAt(target: Unit): boolean
	public BreakRangeOf(target: Unit): number
	public StatesOnAt(target: Unit, time: number): bigint
	public DispelledBy(dispel: SPELL_DISPELLABLE_TYPES): boolean
	public OnwardBlows(threat: Threat, victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/** Its blow at `target` before any amplification or reduction; 0 for a part that only ticks. */
	public abstract GetRawDamage(target: Unit, context?: IDamageContext): number
	/** Its blow at `target` as the ability's damage lands (`Ability.DamageOf`), as its own type. */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/** Fills `out` with the ticks it lays (`Ability.DamageOverTime`); none by default. */
	public DamageOverTime(_out: DamageTicks, _level: number, _target?: Unit): boolean
	/** Fills `out` with a second rule of its ticks (`Ability.BesideOverTime`); none by default. */
	public BesideOverTime(_out: DamageTicks, _level: number): boolean
	/** Seconds after it lands that its ticks reach `target` (`Ability.ReachesAfter`); at once by default. */
	public ReachesAfter(_target: Unit): number
	public DamageUntil(target: Unit, seconds: number, landsAt?: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, health?: number, from?: Vector3, hits?: DamageHits, hop?: number): number
	public TicksUntil(target: Unit, landsAt: number, from: number, until: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, hits?: DamageHits): number
	public FieldDamageUntil(target: Unit, since: number, until: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, type?: DAMAGE_TYPES, hits?: DamageHits, from?: number): number
	public FieldDamageEndsAt(target: Unit, since: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger): number
	public NextFieldTickAt(target: Unit, since: number, from?: number): number
	public FieldLagAt(since: number, at: number): number
}
