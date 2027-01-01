// AUTO-GENERATED - do not edit.
/**
 * The base of every ability and item a unit carries: what the server sends of it, its game data
 * (`AbilityData`) and what the SDK works out from them, from cast timing to damage and
 * prediction. The wrapper class of a hero's ability or of an item overrides members for its
 * mechanic.
 */
declare class Ability extends Entity implements IPredictionProfile {
	/**
	 * The abilities whose effect goes from unit to unit and may come back to one it struck
	 * (`JumpBlows`), each from its first throw until the ability is gone: Chain Frost.
	 */
	public static readonly Jumping: Ability[]
	/** Its game data, found by its name; `AbilityData.empty` for a name the data does not have. */
	public readonly AbilityData: AbilityData
	/**
	 * What the affixes in an item's sockets raise its own values by in the Dark Carnival, which
	 * `GetSpecialValue` counts; `undefined` for an item none of them raises, and for any ability.
	 * @readonly
	 */
	public Raise: Nullable<IItemRaise>
	/** Animation time the server sends with the ability; the SDK reads nothing from it. */
	public readonly AnimTime: number
	/** Whether the server marks its cooldown as indefinite; `Cooldown` does not read it. */
	public readonly IsInIndefiniteCooldown: boolean
	/**
	 * Top level the server sets for it, which `MaxLevel` takes over its data's unless it is -1;
	 * -1 until the server sends one.
	 */
	public readonly MaxLevelOverride: number
	/**
	 * Hero levels between upgrades the server sets for it, which `LevelsBetweenUpgrades` takes
	 * over its data's unless it is -1; -1 until the server sends one.
	 */
	public readonly LevelsBetweenUpgradesOverride: number
	/** Whether the server has it activated; one that is not cannot be used (`CanBeUsable`). */
	public readonly IsActivated: boolean
	/**
	 * Whether its alternate cast is on: an order with it carries the alt-cast flag, and a spell's
	 * icon (`TexturePath`) is its `_secondary` one; an item's icon stays.
	 */
	public readonly AltCastState: boolean
	/** Whether its autocast is on; `UseAbility` with `checkAutoCast` turns it on when it is off. */
	public readonly IsAutoCastEnabled: boolean
	/** Whether the server holds its cooldown still; `Cooldown` then reads `CooldownLength`. */
	public readonly IsCooldownFrozen: boolean
	/**
	 * Whether the server marks it as replicated: its special values are then read for the hero its
	 * owner copies (`Unit.ReplicatingOtherHeroModel`), the data's bare ones while that is unknown.
	 */
	public readonly IsReplicated: boolean
	/**
	 * Whether the server marks it stolen, as Spell Steal's are: the steal's bonuses then cut its
	 * mana cost and add to its spell amplification, and `GetSpecialValue` leaves facet bonuses out
	 * by default.
	 */
	public readonly IsStolen: boolean
	/** Mana cost the server sends; `BaseManaCost` takes the larger of this and its data's. */
	public readonly NetworkedManaCost: number
	/**
	 * Cast point in seconds the server sets for it, which `CastPoint` takes over its own unless it
	 * is -1; -1 until the server sends one.
	 */
	public readonly OverrideCastPoint: number
	/** Game time its last cast point began at; `CooldownDuration` counts from it. */
	public readonly CastStartTime: number
	/** Whether it is toggled on; `UseAbility` with `checkToggled` toggles it on when it is off. */
	public readonly IsToggled: boolean
	/** The dirty-buttons value the server sends with the ability; the SDK reads nothing from it. */
	public readonly DirtyButtons: number
	/** Whether the server marks it as granted by its hero's facet. */
	public readonly GrantedByFacet: boolean
	/** Whether Spell Steal can take it (`rubick_spell_steal.SpellOf`). */
	public readonly IsStealable: boolean
	/** The hero facet key the server sends with the ability; -1 until it sends one. */
	public readonly HeroFacetKey: number
	/**
	 * Handle of the ability the server names as this one's reflection source, for
	 * `EntityManager.EntityByIndex`; `EntityManager.INVALID_HANDLE` until it names one.
	 */
	public readonly ReflectionSourceAbility: number
	/**
	 * Handle of the hidden ability the server ties to this one's display, for
	 * `EntityManager.EntityByIndex`; `EntityManager.INVALID_HANDLE` until it names one.
	 */
	public readonly HiddenAbilityForDisplay: number
	/**
	 * The ability's level; 0 for one not learned yet. For a hero out of sight, the SDK counts up
	 * the levels its player is reported to learn. `AbilityLevelChanged` fires on each change.
	 */
	public Level: number
	/**
	 * Whether it is an empty ability slot: an `EmptyAbility`, `doom_bringer_empty1`,
	 * `doom_bringer_empty2`, `invoker_empty1`, `invoker_empty2`, `rubick_empty1` or
	 * `rubick_empty2`. False for every other ability.
	 */
	public IsEmpty: boolean
	/** True on every ability and item (`Entity.IsAbility`). */
	public IsAbility: boolean
	/**
	 * Whether the server hides it; a hidden one cannot be used (`CanBeUsable`).
	 * `AbilityHiddenChanged` fires on each change.
	 */
	public IsHidden: boolean
	/**
	 * Game time its channel started at, as the server sends it (`IsChanneling`).
	 * `AbilityChannelingChanged` fires on each change.
	 */
	public ChannelStartTime: number
	/** Stays 0: nothing sets it. The seconds until a charge comes back are `CooldownRestore`. */
	public AbilityChargeRestoreTimeRemaining: number
	/**
	 * Its index in its owner's `Unit.Spells`, or `DOTA_SPELL_SLOT_HIDDEN` while it is hidden; an
	 * item has `Item.ItemSlot` instead.
	 * @deprecated Find it by its index in `Unit.Spells`.
	 */
	public AbilitySlot: EAbilitySlot
	/** Profile version of this ability; grows with level, scepter, shard, facet and talents. */
	public readonly Prediction: AbilityPrediction
	/**
	 * Game time the server last showed it entering or leaving its cast point (`IsInAbilityPhase`);
	 * `AbilityPhaseChanged` fires then.
	 */
	public IsInAbilityPhaseChangeTime: number
	/** Game time the server last sent a new cooldown for it; `Cooldown` counts down from then. */
	public CooldownChangeTime: number
	/**
	 * How much the server takes off this cooldown at each of its counts, as the last count it
	 * showed; 0 until it has shown one. It counts a cooldown down in steps and takes a cast only
	 * once a count reads 0, so a count it showed above 0 holds for a step (`Cooldown`).
	 */
	public CooldownStep: number
	/**
	 * Game time the server last sent the seconds until its next charge; `CooldownRestore` counts
	 * down from then.
	 */
	public CooldownRestoreTime: number
	/**
	 * Game time the ability last went off, as the game showed it: its cooldown started, it spent a
	 * charge, or it was toggled on; `-Infinity` until then. A charge coming back, a toggle turned
	 * off and a cast cut short in its cast point do not count, though the last moves
	 * `CastStartTime`. A cast in the fog counts from when it shows.
	 * @example
	 * const fresh = spell.WentOffAt > GameState.RawGameTime - 1
	 */
	public WentOffAt: number
	/**
	 * Always `undefined`: nothing sets it.
	 * @deprecated
	 */
	public readonly ProjectilePath: Nullable<string>
	/**
	 * The shape prediction places for the ability, read from its behavior, radius and speed at
	 * the moment of the call: a vector cast is `Vector`, a point cast with a radius is `Line`
	 * when it travels, `Cone` when it widens or swings (`SectorAngle`), `Circle` otherwise, a
	 * no-target cast with a radius is `AreaOfEffect`, and unit targets, passives and attacks are
	 * `None`. A class overrides this only for a shape the behavior cannot tell, such as an arc.
	 */
	public get SkillShotType(): ESkillShotType
	/** Radius of the shape: how far a line reaches from its axis, or a circle's radius. */
	public get Radius(): number
	/**
	 * Distance the effect travels from the caster: the flight distance a directional ability or
	 * its class names, the cast range otherwise.
	 */
	public get Range(): number
	/** Which units the projectile stops at on its way; `None` for one that flies through everything or has none. */
	public get CollisionFlags(): CollisionFlag
	/** Whose units the projectile collides with. */
	public get CollisionTeam(): CollisionTeam
	/** The unit states the ability puts on what it hits, as a `modifierstate` mask; zero when it applies none. */
	public get AppliesUnitState(): bigint
	/**
	 * Whether the states `AppliesUnitState` names go on its caster rather than on a target:
	 * Supernova's egg, Phantasm's invulnerability, Omnislash's immunity. False for most. A class
	 * whose hit lays states on its target beside a guard of its caster's names both apart
	 * (`HitUnitState`, `GuardUnitState`): Snowball's stun and Tusk's invulnerability in it.
	 */
	public get StatesOnCaster(): boolean
	/**
	 * Seconds from the end of its cast point to the states it guards the unit it lands on with: its
	 * `ActivationDelay` by default, 0 where they come ahead of a delayed effect (Blur's immunity) or
	 * of the blow (`HoldsAtOnce`: Astral Imprisonment's prison), and the negative of its `CastPoint`
	 * where they come as the cast point begins (Raptor Dance's invulnerability).
	 */
	public get StateDelay(): number
	/**
	 * Seconds from the end of its cast point to the dispel a cast of it lays on `target`
	 * (`DispelsCaster`): as its states come (`StateDelay`) by default. A class whose dispel comes
	 * apart from them says when: Phantasm's as its invulnerability ends, Pierce the Veil's ahead of
	 * her spirit form, a thrown potion's as it gets to `target`.
	 */
	public DispelDelay(_target: Unit): number
	/**
	 * The states a cast of it puts on the unit it lands on that keep harm off it, such as an
	 * invulnerability or an immunity: its `AppliesUnitState` by default. A class that lays them
	 * beside other states names only them: Nightmare's invulnerability, not its sleep.
	 */
	public get GuardUnitState(): bigint
	/**
	 * The unit states that keep its effect off a unit as it lands, as a `modifierstate` mask, an
	 * immunity it does not pierce aside: an invulnerability for most. An effect that goes through
	 * that names the ones left, as Global Silence does leaving the game; 0n for one that lands on a
	 * unit out of the game too, as Magnetize does.
	 */
	public get KeptOffBy(): bigint
	/**
	 * The dispel it lays on each enemy it strikes before the rest of it lands, on an invulnerable one too,
	 * none on one out of the game or immune to debuffs: what that takes off (`DispelledBy`), a cyclone for
	 * one, does not keep it off. `SPELL_DISPELLABLE_NONE` for most.
	 */
	public get DispelsFirst(): SPELL_DISPELLABLE_TYPES
	/**
	 * Whether its effect sets the unit it lands on down at once where it stood before: Glimpse. Its
	 * way since is lost, unless a cast of its own keeps its course (`KeepsCourse`). None for most.
	 */
	public get SetsBack(): boolean
	/**
	 * Seconds after the cast goes off that a return (`SetsBack`) sets its unit down, the way back at
	 * its longest: what a response has against it. 0 for the rest.
	 */
	public get ReturnTravel(): number
	/**
	 * Whether a cast of it takes its caster to a spot of its own whatever place he is set down at
	 * meanwhile: a burrow's far end, a remnant, a mark. A return (`SetsBack`) landing on him within
	 * its `GuardDuration` is undone. None for most.
	 */
	public get KeepsCourse(): boolean
	/**
	 * Seconds the states that keep harm off `target` (`GuardUnitState`) last on it - or its damage
	 * kept off (`GuardsDamage`), the invisibility it brings (`IsInvisibility`): as long as the cast
	 * holds it (`GetAppliedDuration`) by default; Nightmare's `nightmare_invuln_time`.
	 */
	public GuardDuration(target: Unit): number
	/**
	 * Damage the barrier a cast of it lays on `target` takes before the unit's health does: of
	 * `BarrierType`, for its `GuardDuration`, as a Pipe of Insight's or an Aphotic Shield's. 0 for
	 * most.
	 * @example
	 * const kept = pipe.BarrierOn(hero) >= laguna.GetDamage(hero)
	 */
	public BarrierOn(_target: Unit): number
	/** Damage its barrier (`BarrierOn`) takes: magical, physical, or `DAMAGE_TYPE_NONE` for any. */
	public get BarrierType(): DAMAGE_TYPES
	/**
	 * The share of each blow of its type its barrier takes (`BarrierOn`) till it is spent: all of it
	 * by default; Flame Guard's `shield_pct_absorb`, the rest getting through.
	 */
	public get BarrierShare(): number
	/**
	 * Whether its barrier takes only what the attacks of enemy heroes deal, not what their spells
	 * do: Frost Shield, Fire Shield. A spell that strikes as an attack is one (`StrikesAsAttack`).
	 * Read off the class's prototype; none for most.
	 */
	public get BarrierOfAttacks(): boolean
	/**
	 * The share of status resistance a cast of it gives `target` for its `GuardDuration`: a hold
	 * that lands while it stands is that much shorter (`IsAffectedByStatusResistance`), one already
	 * on the unit is not - Enrage's `status_resistance`; none for most.
	 * @example
	 * const halved = enrage.StatusResistanceOn(ursa) >= 0.5 && call.IsAffectedByStatusResistance
	 */
	public StatusResistanceOn(_target: Unit): number
	/**
	 * Whether a cast of it lets every attack at the unit it lands on miss for its `GuardDuration` -
	 * a full evasion: Windrun; a true strike lands all the same. None for most.
	 */
	public get EvadesAttacks(): boolean
	/**
	 * Whether the attacks of `attacker` at `target` miss under what a cast of it lays
	 * (`EvadesAttacks`): anyone's by default; a field's evasion, only of who stands outside it -
	 * Magnetic Field.
	 * @example
	 * const missed = field.EvadesAttacksOf(sniper, hero)
	 */
	public EvadesAttacksOf(_attacker: Unit, _target: Unit): boolean
	/**
	 * Whether every attack of the unit it hits misses for its `GetAppliedDuration` - a full blind:
	 * Laser; a true strike lands all the same. Not one that only may miss. Read off the class's
	 * prototype; none for most.
	 */
	public get BlindsTarget(): boolean
	/**
	 * Whether a cast of it at a point has its caster parry the attacks of enemy heroes that come
	 * from in front of where it is cast, for its `GuardDuration`: none of their damage is taken,
	 * and its caster faces that way at once - Shodo Sai. Read off the class's prototype; none for most.
	 */
	public get ParriesAttacks(): boolean
	/**
	 * The share of its effect a cast of it at its own caster gives him, against a cast at another
	 * unit: all of it by default; Solar Crest's `self_efficacy` percent.
	 * @example
	 * const ally = crest.SelfEfficacy < 1
	 */
	public get SelfEfficacy(): number
	/**
	 * Whether a cast of it at nothing guards the units of its caster's side within its `AOERadius`
	 * too, not its caster alone: its states, its barrier and the damage it keeps off go on each.
	 * Pipe of Insight, Guardian Angel, Warcry. Read off the class's prototype; false for most.
	 */
	public get GuardsAllies(): boolean
	/**
	 * Whether the dispel a cast of it at nothing lays on its caster (`DispelsCaster`) goes on the
	 * units of its side within its `AOERadius` too: Hand of God with its talent; not Guardian
	 * Greaves. Read off the class's prototype; false for most.
	 */
	public get DispelsAllies(): boolean
	/**
	 * Whether a cast of it keeps all damage off the unit it lands on for its `GuardDuration`, apart
	 * from any state - a stun lands all the same: Mischief's absolute no-damage. None for most.
	 */
	public get GuardsDamage(): boolean
	/**
	 * Whether a cast of it keeps all damage of `type` off the unit it lands on for its
	 * `GuardDuration`, states landing all the same: every type when it keeps all (`GuardsDamage`),
	 * physical for an ethereal form (Ghost Scepter, Decrepify), pure for a debuff immunity
	 * (`GuardUnitState`: Black King Bar, Rage) unless the spell pierces it (`pierces`): Whirling
	 * Death's, not Brain Sap's. False for most.
	 * @example
	 * const kept = ghost.GuardsDamageOf(quills.DamageType)
	 */
	public GuardsDamageOf(type: DAMAGE_TYPES, pierces?: boolean): boolean
	/**
	 * Whether a cast of it turns the damage its caster takes back at whoever dealt it for its
	 * `GuardDuration` (`DamageReturnedTo`, `ReturnsDamageAt`) - the blow and its states land all the
	 * same: Blade Mail's Damage Return. Read off the class's prototype; none for most.
	 */
	public get ReturnsDamage(): boolean
	/**
	 * What a cast of it, standing on its owner, sends back at `source` of a hit of `raw` damage of
	 * `type` the owner takes from it, `raw` before the owner's reductions (`ReturnsDamage`): Blade
	 * Mail's `active_reflection_pct` of it, through `source`'s resistances; 0 for one that sends
	 * nothing back.
	 * @example
	 * const back = bladeMail.DamageReturnedTo(lina, laguna.GetRawDamage(hero), laguna.DamageType)
	 */
	public DamageReturnedTo(_source: Unit, _raw: number, _type: DAMAGE_TYPES): number
	/**
	 * Whether the return a cast of it lays on its owner (`ReturnsDamage`) stands at game time `time`:
	 * Blade Mail's Damage Return, up and not over by then; never for one that sends nothing back.
	 */
	public ReturnsDamageAt(_time: number): boolean
	/**
	 * Whether a cast of it disarms whoever lands an attack on the unit it lies on, for its
	 * `GuardDuration`: that blow lands, the attacker's next do not come - Reactive Tazer. An
	 * attacker immune to debuffs is not disarmed. Read off the class's prototype; none for most.
	 */
	public get DisarmsAttackers(): boolean
	/**
	 * Whether a cast of it makes the unit it lies on strike back at whoever damages it, by chance
	 * on each blow, for its `GuardDuration`: the blow lands all the same - Mjollnir's Static Charge.
	 * Read off the class's prototype; none for most.
	 */
	public get StrikesAttackers(): boolean
	/**
	 * Whether an effect of it strikes its caster's enemies though the game's data does not say so: a
	 * blow with no damage type (Urnaconda's ward coming down), a passive's, with no cast (the barrel
	 * Techies leave where they die), or a later one: round a unit of its caster's side it is cast at
	 * (the charge of Reactive Tazer), or as another cast calls it (Ice Blast). Read off the class's
	 * prototype, at its best: with the Scepter or the Shard that brings it. None for most.
	 */
	public get StrikesEnemies(): boolean
	/**
	 * Whether a cast of it keeps the unit it lands on alive for its `GuardDuration`: a least health
	 * of 1 its modifier declares (`MODIFIER_PROPERTY_MIN_HEALTH`) - Shallow Grave, Battle Trance;
	 * the blows and the states land all the same. None for most.
	 * @example
	 * const saved = hero.DiesAt(3, { AliveFrom: up, AliveUntil: up + grave.GuardDuration(hero) })
	 */
	public get KeepsAlive(): boolean
	/**
	 * Whether a cast of it puts a shell on the unit it lands on (its caster, for one cast at
	 * nothing) that takes every spell a Linken's Sphere would take (`TriggersSpellBlock`) landing
	 * while the shell stands (`GuardDuration`, `Unit.AbsorbsAt`): Counterspell, Linken's Sphere
	 * cast at an ally. A Lotus Orb only sends the spell back (`ReflectsTargetedSpells`). False for
	 * most.
	 */
	public get BlocksTargetedSpells(): boolean
	/**
	 * Whether a cast of it puts a shell on the unit it lands on (its caster, for one cast at
	 * nothing) that sends back at their caster the spells a Linken's Sphere would take
	 * (`TriggersSpellBlock`) landing while it stands (`GuardDuration`, `Unit.ReflectsAt`): Lotus
	 * Orb, Counterspell. The spell still takes the unit unless the shell also blocks it
	 * (`BlocksTargetedSpells`) or coming back frees the unit (`SentBackFrees`). False for most.
	 */
	public get ReflectsTargetedSpells(): boolean
	/**
	 * Whether its effect, sent back at its caster by a shell (`ReflectsTargetedSpells`), lets go of
	 * the unit it was cast at: a channelled spell whose hit takes away casting (a stun, a hex, a
	 * silence: `HitUnitState`) breaks its own channel, and what the channel held goes free.
	 * Dismember, Fiend's Grip, Shackles.
	 * @example
	 * const freed = hero.LotusAt(goesOff) && threat.Ability.SentBackFrees
	 */
	public get SentBackFrees(): boolean
	/**
	 * As `SentBackFrees`, for an ability of this class before any unit carries it, `data` its game
	 * data: read off the class's prototype.
	 */
	public SentBackFreesOf(data: AbilityData): boolean
	/**
	 * Whether its guard (`GuardDuration`) keeps off a projectile homing on the unit it guards: all
	 * do but one whose cast puts the projectile's hit off past it - Mischief, the projectile coming
	 * down to what Monkey King turned into a tenth of a second later from near him.
	 */
	public get GuardsHoming(): boolean
	/**
	 * Whether `order`, given to its caster while its guard stands, ends the guard early. A
	 * channelled guard (Phase Shift, Tricks of the Trade) ends by any order that cuts a channel: a
	 * walk, an attack, a stop, or a cast that does not keep it (`KeepsChannel`), never one queued.
	 * No order ends a guard of another kind, such as a cyclone or an immunity, unless its class
	 * says so.
	 */
	public GuardBrokenBy(order: ExecuteOrder): boolean
	/**
	 * The ability of its owner that ends what a cast of it put on its owner - Nightmare End wakes
	 * Bane from his own Nightmare; none for most.
	 */
	public get EndedBy(): Nullable<Ability>
	/**
	 * The point `caster` casts it at for the states it puts on its caster (`StatesOnCaster`): its
	 * own position by default, as for Tricks of the Trade. A class whose states need something at
	 * the point says where, as Sleight of Fist toward the units it may strike, and returns
	 * `undefined` when there is no such point.
	 */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/**
	 * The unit `caster` casts it at, for the states it puts on its caster (`StatesOnCaster`): the
	 * caster itself where it may be cast at it. For one cast only at others (Omnislash, Swift
	 * Slash), the nearest unit in sight it may be cast at within its cast range, with no walk to
	 * it - far enough for one that flies its caster there (`FlightGuard`); `undefined` with none.
	 * One whose heal comes to its caster off another unit names that unit: Sunder, Brain Sap.
	 */
	public StatesTargetOf(caster: Unit): Nullable<Unit>
	/**
	 * Whether a cast of it moves its caster along the way the caster faces, wherever it is aimed -
	 * Force Staff's push on the caster, Mirana's Leap: a caster that turns first moves the way it
	 * turned (`MotionAlong`). None for most.
	 */
	public get MovesAlongFacing(): boolean
	/**
	 * Whether a cast of it that moves its caster moves an enemy too, the two apart: aimed at him
	 * (`MovesOnto`) or at a point by him (`MovesTo`), `MotionOn` telling where each goes -
	 * Hurricane Pike at an enemy, a Concussive Grenade bursting beside one. Such a cast answers a
	 * spell that reaches from its caster by leaving him out of reach too. None by default.
	 */
	public get PartsFromEnemy(): boolean
	/**
	 * The farthest its owner's middle may stand from an enemy's edge for a cast at that enemy to push
	 * the two apart (`PartsFromEnemy`, `MovesOnto`), with no turn and no walk; 0 for a cast that
	 * parts none by being aimed at him.
	 */
	public get PartsWithin(): number
	/**
	 * Whether a cast of it moves its caster - a blink, a dash, a leap, a push along its facing, a
	 * throw back from what it is cast at: Blink, Waveform, Skewer, Pounce, Force Staff on itself,
	 * Concussive Grenade. Where it sets it down is `MotionOn`, `MotionAlong` along its facing, or a
	 * point of `MovesTo` or a unit of `MovesOnto` it is aimed at. A blink (`IsBlink`) and one moving
	 * it along its facing by default.
	 */
	public get MovesCaster(): boolean
	/**
	 * How far a cast of it moves its caster at most, in units (`MovesCaster`): its `Range` for one
	 * moving it along its facing, its cast range for one aimed. A class whose range is its effect's,
	 * not its hop's, names it: Heavenly Jump, Crystal Clone.
	 */
	public get MoveLength(): number
	/**
	 * Units a second a cast of it takes its caster to what it goes by (`NeedsAnchor`), the flight of
	 * what it throws there first counted in: Timber Chain's chain flies out as fast as it pulls him
	 * then. Infinity for one that sets him down there at once.
	 */
	public get RideSpeed(): number
	/**
	 * Whether it moves its caster (`MovesCaster`), lays its states on him (`StatesOnCaster`), holds what
	 * it takes or goes at all only by something that stands out there already - a unit, a tree, a mark
	 * or an image of his: Phantom Strike, Timber Chain, Reality, Bushwhack, Visage's Stone Form. False
	 * for a cast he may aim anywhere or at nothing, and for one moving him along his facing.
	 * @example
	 * const always = move.MovesCaster && !move.NeedsAnchor
	 */
	public get NeedsAnchor(): boolean
	/**
	 * How far from an allied hero, its caster among them, a cast of it at a point comes down: the
	 * game sets a point farther off this far from the nearest one, toward the point - Solar
	 * Guardian, cast anywhere on the map. 0 for one that lands where it is aimed.
	 * @example
	 * const near = guardian.LandingOffset > 0 && ally.Distance2D(point) <= guardian.LandingOffset
	 */
	public get LandingOffset(): number
	/**
	 * Whether casting it dodges the tracking projectiles flying at its caster that the game lets be
	 * dodged (`Threat.Disjointable`): a split, a blink. None for most.
	 */
	public get Disjoints(): boolean
	/**
	 * Seconds from the end of its cast point to its dodge (`Disjoints`): none for most, whose cast
	 * dodges as it goes off; Shadow Realm's comes as its fade ends.
	 */
	public get DisjointDelay(): number
	/**
	 * Whether its dodge (`Disjoints`) comes before the state it puts on its caster is up: a blow the
	 * dodge sets off (`StrikesOnMiss`) finds him without it. False for one in its state by then:
	 * Phase Shift.
	 */
	public get DodgesFirst(): boolean
	/**
	 * Whether a dodge (`Disjoints`) takes the projectile it sends at a unit off it, as the projectile
	 * itself tells once it flies (`Threat.Disjointable`). False for one the game sends past any dodge
	 * (Chain Frost, Arcane Bolt), for what comes as no projectile (a creature, its caster, a link),
	 * for one a dodge only sets off (`StrikesOnMiss`) and for any other once a projectile of it was
	 * seen to be one no dodge takes off (`Undodged`).
	 */
	public get Disjointable(): boolean
	/**
	 * Whether its class names the particle its projectile flies as (`@ProjectileParticle`): an attack of
	 * its caster's carrying it, so named, is a threat in flight too - Frost Arrows, Impetus. Read off
	 * the class's prototype.
	 */
	public get NamesProjectile(): boolean
	/** Notes that a projectile of it came as one the game lets no dodge take off: `Disjointable` is false from then on. */
	public Undodged(): void
	/**
	 * Whether a projectile of the ability `name` was seen to be one no dodge takes off (`Undodged`),
	 * for a reader of its class with no ability of it at hand: `Disjointable` off a prototype tells
	 * only what the class itself says.
	 */
	public static SeenUndodged(name: string): boolean
	/**
	 * Whether its projectile, once dodged (`Threat.Disjointable`), still takes the unit it flew at
	 * where that stood: it lays its area there (Storm Hammer) or bounces off that spot at whoever is
	 * near (Acorn Shot). False for most, whose effect is lost with their target, whatever area it
	 * would have laid round it.
	 */
	public get LandsDodged(): boolean
	/**
	 * How far from where its projectile comes down, once dodged, it still takes a unit
	 * (`LandsDodged`): its area, or how far it bounces from there. 0 for one lost with its target.
	 */
	public get DodgedReach(): number
	/**
	 * The unit states the effect puts on the units it hits, as a threat to them: `AppliesUnitState`,
	 * none while those go on its caster (`StatesOnCaster`); a class whose hit lays other states
	 * than its caster takes names them.
	 */
	public get HitUnitState(): bigint
	/**
	 * Seconds after its effect gets to a unit that the states it lays on it (`HitUnitState`, or
	 * `MoreUnitState` of one whose hold comes later) come: Solar Guardian's pulses hurt from its
	 * channel's start, its stun lands with her. 0 for most, below it for one that holds ahead of its
	 * blow (`HoldsAtOnce`): Reaper's Scythe.
	 */
	public get HitStateLag(): number
	/**
	 * Seconds it hurts the unit it takes before the states it lays on it come (`HitStateLag`):
	 * Supernova's sun, Cold Feet. What such damage puts on a cooldown (`HurtCooldown`) answers no
	 * hold of its. 0 for one that hurts no sooner than it holds.
	 */
	public get HurtsBefore(): number
	/**
	 * Seconds a unit in its effect goes unhurt at the longest: till the first tick of the damage over
	 * time it lays, or from one to the next for a unit that comes into its field as it lies
	 * (`DamageOverTime`); as long as they last for ticks that may all miss it (`DamageTicks.Random`).
	 * What such damage puts on a cooldown (`HurtCooldown`) leaves it only sooner. `Infinity` for one
	 * that lays none.
	 */
	public get HurtGap(): number
	/**
	 * Seconds of cooldown an enemy hero's damage to its owner puts it on at the least: Blink Dagger.
	 * 0 for most.
	 */
	public get HurtCooldown(): number
	/**
	 * The states it may lay on a unit besides those its cast lays on every one (`HitUnitState`): by a
	 * part of it (`AbilityPart`: Ink Swell's stun as it ends, the silence of Last Word), or on some
	 * only (Flux's silence on a lone unit). Weighing the whole spell before a fight counts both.
	 * @example
	 * const holds = CapabilitiesLost(spell.HitUnitState | spell.MoreUnitState)
	 */
	public get MoreUnitState(): bigint
	/**
	 * Whether what it lays besides its cast's states (`MoreUnitState`) comes a while after that has
	 * landed, the unit free till then: a dispel cast between takes it off - Cold Feet, Last Word.
	 */
	public get MoreComesLater(): boolean
	/** Whether the caster runs to a marked target until it hits or a push interrupts the charge. */
	public get ChargesTarget(): boolean
	/**
	 * Whether the unit states of a cast at a unit come as the cast gets to it, its blow landing
	 * `ActivationDelay` later: Reaper's Scythe stuns first and strikes as the stun ends. False for
	 * most, whose states come with the blow (`Threat.HoldsFrom`).
	 */
	public get HoldsAtOnce(): boolean
	/**
	 * Whether the blow of its cast leaves the target 1 health at least, whatever it deals: Noxious
	 * Plague's impact; its ticks tell it by themselves (`DamageTicks.Spares`). None by default.
	 */
	public get BlowSpares(): boolean
	/**
	 * Seconds the blow of its effect lands after that gets to a unit, its unit states on the unit from
	 * then: Burrowstrike hurts as the unit comes down from the toss. 0 for most.
	 */
	public get BlowLag(): number
	/**
	 * Units a second `caster` goes at as he rushes at a unit (`ChargesTarget`, `ThreatRush`): his own
	 * move speed by default.
	 */
	public ChargeSpeedOf(caster: Unit): number
	/**
	 * Units short of the target's hull a rush at it (`ChargesTarget`, `ThreatRush`) strikes at: its
	 * owner's attack range by default.
	 */
	public get ChargeContact(): number
	/**
	 * Units between the middles of `flying`, a unit a cast of it spawned to home on `target`, and of
	 * `target` at which it strikes: as their hulls meet by default.
	 */
	public HomingContact(flying: Unit, target: IPredictionTarget): number
	/**
	 * The unit a rush shown by `modifier` (`ChargesTarget`, `ThreatRush`) goes at: the modifier's
	 * bearer by default; `undefined` when it is not known.
	 */
	public ChargeTargetOf(modifier: Modifier): Nullable<Unit>
	/**
	 * Whether the projectile it throws at a unit is a sight alone (`TrackingProjectile.IsForShow`):
	 * the ability has struck as its cast went off, like Laser, or strikes after it, like Rebound,
	 * whose projectile is Marci's run.
	 */
	public get ThrowsForShow(): boolean
	/**
	 * Whether what its owner's illusions throw as he casts it deals damage; false for most, an
	 * illusion's projectile being a sight alone (`TrackingProjectile.IsForShow`).
	 */
	public get IllusionsThrow(): boolean
	/**
	 * Seconds a caster stands under the modifier of his ride along a line (`ThreatCharge`) or at a
	 * unit (`ThreatRush`) before he sets off; 0 for most.
	 */
	public get ChargeDelay(): number
	/**
	 * Seconds its caster winds it up once cast before it sets out, as long as he lets it: Onslaught,
	 * Snowball. He may let it go sooner, so an enemy's gives no more warning by it. 0 for most.
	 * @example
	 * const holdsIn = timeline.HitTime + stun.WindsUpFor + stun.HitStateLag
	 */
	public get WindsUpFor(): number
	/**
	 * Whether the unit `modifier` (`ThreatCharge`) is on rides along a line under it: its caster
	 * alone by default; a class that kicks or pulls another unit through others says so.
	 */
	public ChargesOn(modifier: Modifier): boolean
	/**
	 * Whether the ride along a line (`ThreatCharge`) shown by `modifier` is over though the modifier
	 * stays on: Swashbuckle's dash, once the slash has begun. False by default.
	 */
	public ChargeOver(_modifier: Modifier): boolean
	/**
	 * How far from its way a ride along a line (`ThreatCharge`) strikes, in units: its `Radius` by
	 * default.
	 */
	public get ChargeRadius(): number
	/**
	 * How far ahead of its rider a ride along a line (`ThreatCharge`) strikes, in units: Skewer's
	 * projectile goes a step before Magnus; 0, by default, for one that strikes where the rider is.
	 */
	public get ChargeLead(): number
	/**
	 * Where a ride along a line (`ThreatCharge`) shown by `modifier` ends, when it goes straight
	 * there: the spot Geomagnetic Grip pulls a stone to; `undefined` for one read off its way.
	 */
	public ChargeGoalOf(_modifier: Modifier): Nullable<Vector3>
	/**
	 * Whether a ride along a line (`ThreatCharge`) goes by stretches with rests between, each
	 * `ChargeRange` long at the most: it strikes nobody while it rests. Roll Up's bounces.
	 */
	public get ChargeRests(): boolean
	/**
	 * Seconds after a projectile of it that flies along a line struck a unit that it strikes the
	 * unit again while it still covers it, each time for `JumpDamageShare(1)` of its blow: Illusory
	 * Orb; the next of a stream of them, Shriek's waves; `Infinity`, once, by default.
	 */
	public get PassStrikesEvery(): number
	/**
	 * How far a ride along a line (`ThreatCharge`) goes at the most, in units: its range or cast
	 * range, whichever is more, by default.
	 */
	public get ChargeRange(): number
	/**
	 * Seconds after a ride along a line (`ThreatCharge`) struck a unit that it may strike it again;
	 * `Infinity`, once a ride, by default.
	 */
	public get ChargeStrikesAgainAfter(): number
	/**
	 * Whether the blow the end of `modifier` brings (`ThreatBurst`) comes at once when it is taken
	 * off before its time; by default there is none then.
	 */
	public BurstsOnRemoval(_modifier: Modifier): boolean
	/**
	 * Seconds between two hops of an effect that jumps on from the unit it is cast at (`JumpCount`):
	 * Arc Lightning's `jump_delay`.
	 */
	public get JumpDelay(): number
	/**
	 * Seconds a hop of its effect flies to a unit `distance` from the one it struck last, beside
	 * `JumpDelay`: a splinter's of Splinter Blast. None for one whose hops land at once.
	 */
	public JumpFlight(_distance: number): number
	/**
	 * Adds to `out` the blows on `victim` within `horizon` seconds that its projectile `threat`,
	 * still on its way to another unit, deals once it is there: Mystic Snake's next jump, the
	 * splinters of Splinter Blast (`HopOnTo`). None by default. A jump that may go at others counts
	 * at the highest roll alone. `Unit.TriggeredBlows` adds them up.
	 */
	public OnwardBlows(_threat: Threat, _victim: Unit, _horizon: number, _out: IncomingDamageEntry[]): void
	/**
	 * Adds to `out` the blows on `victim` within `horizon` seconds that its effect, going from unit
	 * to unit, may still deal it: the next jump at it and the way back to it by a unit beside it,
	 * the effect in flight or resting between two jumps. The blow of a projectile flying at
	 * `victim` itself is that projectile's (`Threat`), not among them. None by default; asked of the
	 * abilities in `Jumping` alone, by `Unit.TriggeredBlows`.
	 */
	public JumpBlows(_victim: Unit, _horizon: number, _out: IncomingDamageEntry[]): void
	/** How far from the unit it struck last its effect jumps on to another (`JumpCount`), in units. */
	public get JumpRadius(): number
	/** Hops its effect makes at the most after the unit it is cast at; 0 for one that does not jump. */
	public get JumpCount(): number
	/**
	 * Share of its blow at the unit it is cast at that hop number `hop` (1 for the first,
	 * `JumpCount`) deals: 1 by default.
	 */
	public JumpDamageShare(_hop: number): number
	/**
	 * Seconds after its blow that the ticks of its damage over time (`DamageOverTime`) no modifier on
	 * the unit shows go on: Starstorm's second star. Its cast threat stands till the last of them; 0
	 * for most.
	 */
	public get CastTicksFor(): number
	/**
	 * Game time the effect lands on `unit`, which a modifier of its cast marks for it
	 * (`ThreatModifierMark`); `Infinity` for an ability that marks none.
	 */
	public MarkLandsAt(_unit: Unit): number
	/**
	 * The dispel its cast lays on its caster - cast on the caster, for one cast at a unit: a basic
	 * one (`SPELL_DISPELLABLE_YES`) or a strong one (`SPELL_DISPELLABLE_YES_STRONG`), what each
	 * takes off as `DispelledBy` says; `SPELL_DISPELLABLE_NONE` for most. The game data names it
	 * nowhere: a class says so.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/**
	 * Whether a dispel of strength `dispel`, as `DispelsCaster` names one, takes off what its
	 * effect lays on the units it hits, by the data's `SpellDispellableType`: a basic one
	 * (`SPELL_DISPELLABLE_YES`) what is marked so, such as roots, silences and sleep; a strong one
	 * (`SPELL_DISPELLABLE_YES_STRONG`) that and what is marked strong, such as stuns and hexes.
	 * Nothing takes off what is marked `SPELL_DISPELLABLE_NO` or not marked.
	 * @example
	 * const freed = threat.Ability.DispelledBy(manta.DispelsCaster)
	 */
	public DispelledBy(dispel: SPELL_DISPELLABLE_TYPES): boolean
	/**
	 * Whether the projectile hits with a flat front as wide as the effect rather than a round
	 * head: a wave reaches a unit when its front line passes it, a bolt when its head touches it.
	 */
	public get FlatFront(): boolean
	/**
	 * Whether its area round the caster (`SkillShotType` AreaOfEffect) spreads out of him at its
	 * `Speed` from where he stood as it went off, taking each unit as it gets there: Ravage's
	 * spikes, Poison Nova, Scream of Pain's bolts, Shiva's blast. Off for an area whose `Speed` is
	 * the caster's own or his attack's - Gyroshell, Shukuchi, Flak Cannon.
	 */
	public get SpreadsFromCaster(): boolean
	/** Units out of the caster the edge of a wave spreading out of him (`SpreadsFromCaster`) sets out at. */
	public get WaveLead(): number
	/**
	 * Units per second the edge of a wave spreading out of its caster (`SpreadsFromCaster`) runs at:
	 * its `Speed`, more for one whose lines widen on their way.
	 */
	public get WaveSpeed(): number
	/**
	 * Units behind the edge of a wave spreading out of its caster (`SpreadsFromCaster`) that it still
	 * takes a unit it has not taken, one invulnerable as the edge went by: all it has covered by
	 * default, as Poison Nova, Shiva's blast and a spray of quills do; none for one whose bolts each
	 * seek a unit out (`SeeksUnits`).
	 */
	public get WaveDepth(): number
	/**
	 * Seconds what it sends out along a line or a cone goes on taking a unit of hull `hull` that
	 * stands in its way, from the moment it gets to it: until its round head is past the unit, at
	 * its widest (`ProjectileRadius`), or the front of a cone or a flat wave (`FlatFront`).
	 * None for one that does not travel (`Travels`) or spreads out of its caster (`WaveDepth`).
	 */
	public PassesFor(hull: number): number
	/**
	 * Seconds what it sends at a unit of hull `hull` (`AimsAtUnit`) goes on taking it from when it
	 * gets to it, as it goes over it (`PassesFor`): a state shorter than that does not see
	 * Snowball or Hunter's Boomerang past.
	 */
	public TakesTargetFor(hull: number): number
	/**
	 * Whether, cast at nothing, it sends a projectile homing on a unit in reach or one on each -
	 * Concussive Shot, Death Pulse: once it is cast no way on foot leads out of it.
	 */
	public get SeeksUnits(): boolean
	/**
	 * Whether its channel looses its effect all through from its start, one projectile after
	 * another, rather than once as it ends: Bubble Cannon's bubbles. Its cast threat then goes off
	 * as the channel starts and stands until it ends, a front setting out every moment and hitting
	 * a unit again and again; the projectiles it shows add to it instead of replacing it.
	 */
	public get ChannelStreams(): boolean
	/**
	 * Whether its effect lands as its channel ends, as most channels' do. Not one whose effect
	 * lands as its cast point ends, its channel only keeping hold of what it took (Roshan's grab),
	 * nor one whose channel is a tether its modifier tells (`ThreatTether`): its channel raises no
	 * cast threat of its own.
	 */
	public get ChannelLands(): boolean
	/**
	 * Whether it is cast at a unit with no shape its caster's facing places (a hex, a Laguna Blade,
	 * a Lightning Bolt that strikes the unit nearest its spot): aimed at the unit its caster faces,
	 * it lands on that unit wherever it goes. A vector cast at a unit too, such as Walrus Kick: the
	 * vector only says where the unit is sent.
	 */
	public get AimsAtUnit(): boolean
	/**
	 * How far from its caster its effect lands at most: its range or cast range and its width; a
	 * cast at a unit (`AimsAtUnit`) keeps going at it `CastRangeBuffer` past its cast range.
	 */
	public get ThreatReach(): number
	/**
	 * How far off its effect takes the longest to come from: its whole reach for most, `Infinity`;
	 * nearer for a dash quicker from afar (Activate Fire Remnant).
	 */
	public get SlowestFrom(): number
	/**
	 * Seconds its effect flies from the caster to a unit `distance` away with hull `hull` once the
	 * cast goes off: to the unit's edge for a cast at it or a bolt that seeks it out (`SeeksUnits`),
	 * and for a wave out of the caster (`SpreadsFromCaster`) less the edge it sets out with
	 * (`WaveLead`); to the point a circle lands at; for another shape, until its front reaches the
	 * unit: its `StrikeRadius` ahead of it, as wide as it has grown by then (`ProjectileEndRadius`),
	 * or the unit's middle for a flat one (`FlatFront`). None for one that lands at once.
	 */
	public FlightTo(distance: number, hull: number): number
	/**
	 * Whether the game times its flight by the way it goes (`FlightTo`), not by a speed of its own:
	 * Rock Throw, `min_travel_time` for a point near and `max_travel_time` for the farthest. A cast
	 * of it lands by that time. False for most.
	 */
	public get TimesFlight(): boolean
	/**
	 * Seconds from the first sign of a cast of it (its cast point, or the effect for one with none)
	 * to its landing on a unit `distance` from the caster with hull `hull`: cast point, activation
	 * and flight (`FlightTo`). A response has from `ThreatLead(0)` to `ThreatLead(ThreatReach)`
	 * against it; 0 for a cast with no cast point, activation or flight.
	 * @example
	 * const always = hero.ResponseTime(manta) - GameState.RawGameTime < laguna.ThreatLead(0)
	 */
	public ThreatLead(distance: number, hull?: number): number
	/**
	 * Seconds of its warning (`ThreatLead`) its caster may leave out, letting it go at any moment of
	 * its wind-up: Powershot's channel, Illuminate's, the charge of Reactive Tazer. 0 for most.
	 * @example
	 * const least = powershot.ThreatLead(distance) - powershot.LetGoSooner
	 */
	public get LetGoSooner(): number
	/**
	 * Whether a modifier it puts on times its effect (its end, or the unit it marks) rather than its
	 * cast point: the giant clown's Melee Smash lands as its thinker runs out. Such a cast reaches
	 * `PredictionSDK.Threats` while it winds up, though its data gives no cast point.
	 */
	public get TimedByModifier(): boolean
	/**
	 * Whether a linear projectile of the ability flying at `speed` carries its landing to its end,
	 * hitting nothing on its way: a landing's (`SkillShotType` Circle) - Ghostship's ship,
	 * Flamebreak's flask. A bolt that hits as it goes does not.
	 */
	public CarriesLanding(_speed: number): boolean
	/**
	 * Units the hitting front runs ahead of the projectile the game reports; zero for one that hits
	 * where it is. A wave that widens harms from its leading edge, which stands its end radius
	 * ahead of that point.
	 */
	public get FrontLead(): number
	/**
	 * How far ahead of its caster the line of a strike that lands along it at once starts: one right
	 * behind him it takes only from close by - Boundless Strike, Echo Slash. 0 for most.
	 */
	public get StartsAhead(): number
	/** Whether it flies as a line: a `Line` or `Vector` shape (`SkillShotType`) with a `Speed`. */
	public get IsDodgeableProjectile(): boolean
	/** Whether the target's status resistance shortens the ability's durations; off for the few the game exempts. */
	public get IsAffectedByStatusResistance(): boolean
	/**
	 * Whether casting at an enemy unit is eaten by Linken's Sphere or sent back by Lotus Orb, as
	 * the ability stands now - its behaviour, teams and types may change with Aghanim's, a talent,
	 * a facet (`MeetsSpellBlock`).
	 */
	public get TriggersSpellBlock(): boolean
	/**
	 * As `TriggersSpellBlock`, for an ability of this class before any unit carries it, `data` its
	 * game data: read off the class's prototype.
	 * @example
	 * const urn = AbilityData.GetAbilityByName("item_urn_of_shadows")
	 * const urnClass = EntityManager.GetConstructorByName<Ability>("item_urn_of_shadows")
	 * const popsSphere = urn !== undefined && urnClass?.prototype.TriggersSpellBlockOf(urn) === true
	 */
	public TriggersSpellBlockOf(data: AbilityData): boolean
	/**
	 * Whether its effect holds what it lands on where it stands - a stun, a root, a freeze, a
	 * nightmare (`ImmobilizingStates`); not a hex, under which the unit walks: by the states it
	 * applies (`AppliesUnitState`), a constant of the class, so it answers off the class's prototype
	 * before any unit carries the ability.
	 * @example
	 * const holds = EntityManager.GetConstructorByName<Ability>("invoker_tornado")?.prototype.Immobilizes
	 */
	public get Immobilizes(): boolean
	/** Seconds the cast animation holds the caster after the cast point; zero without animation data. */
	public get CastBackswing(): number
	/** Whether a cast `CastPredicted` sent is still before its cast point, where a stop order can take it back. */
	public get IsCastPending(): boolean
	/** A prediction the class runs instead of the core, built from the same primitives; `undefined` by default. */
	public get PredictionStrategy(): Nullable<IPredictionStrategy>
	/**
	 * Seconds the ability's effect holds `target`: how long it holds a unit it hits
	 * (`AppliedDuration`), cut by the target's status resistance where the game applies it.
	 */
	public GetAppliedDuration(target: Unit): number
	/**
	 * What a hit of the ability does to a unit as the ability stands, effect by effect: the unit
	 * states each takes and for how long, a push it carries (`FillEffects`). Refilled on every read.
	 * @example
	 * const effects = hex.Effects
	 * effects.LostFor(EUnitCapability.Fight) // the hex's seconds: no attack, spell or item
	 */
	public get Effects(): AbilityEffects
	/**
	 * The effects of a hit on `target` (`FillEffectsOn`), each for as long as it holds that unit,
	 * and the changes of its move speed the hit brings (`FillSpeedChangesOn`). A duration is cut as
	 * `GetAppliedDuration` cuts it: by the unit's status resistance where the game applies it, and
	 * by whatever else the class counts of it. Refilled on every read.
	 */
	public EffectsOn(target: Unit): AbilityEffects
	/**
	 * The attachment of its owner's model its projectile leaves from
	 * (`GetProjectileStartingPosition`): `attach_hitloc` by default.
	 */
	public get ProjectileAttachment(): string
	/**
	 * Seconds from an order now to the end of its cast point, with no turn: `CastPoint` and
	 * `GameState.InputLag` (`GetCastDelay` adds the turn).
	 */
	public get CastDelay(): number
	/** Whether its effect makes a unit invisible: Shadow Blade, Glimmer Cape. False for most. */
	public get IsInvisibility(): boolean
	/**
	 * The most seconds the invisibility it brings (`IsInvisibility`) may come past `StateDelay`: the
	 * game looks whether a fade is over every third tick alone, so two ticks for one with a fade
	 * time; none for one that hides at once, nor for one its class times to the tick (Shadow Walk).
	 * @example
	 * const hidden = hero.ResponseTime(blade) + blade.FadeLag < threat.GoesOffAt
	 */
	public get FadeLag(): number
	/**
	 * Whether the invisibility it brings (`IsInvisibility`) stays though the enemy sees through
	 * invisibility - a Gem, a Sentry Ward, a mark that reveals: Shadow Dance's (TRUESIGHT_IMMUNE).
	 * Read off the class's prototype; none for most.
	 */
	public get HidesFromTrueSight(): boolean
	/**
	 * How near an enemy hero ends the invisibility it brings (`IsInvisibility`) - Blur's `radius`:
	 * within it the bearer stays seen; none for most.
	 */
	public get RevealedWithin(): number
	/**
	 * Whether the invisibility it brings comes back with a new fade after an attack or a cast
	 * reveals its bearer, its buff lasting its whole duration (`MaxDuration`) through the reveals:
	 * Moonlight Shadow. A Shadow Blade's walk ends with the reveal. False for what hides no one.
	 * @example
	 * const fightBuff = ability.IsInvisibility && ability.InvisibilityReturns
	 */
	public get InvisibilityReturns(): boolean
	/**
	 * Seconds the attack that ends the invisibility it brings stuns its target: Shadow Walk's.
	 * None for an invisibility whose reveal does nothing to the target, and for what hides no one.
	 * @example
	 * const strikes = ability.RevealStunDuration > 0 // a cast before the swing wastes the stun
	 */
	public get RevealStunDuration(): number
	/**
	 * How far from its bearer, at most, the units the invisibility it brings summons as it ends
	 * stand: Skeleton Walk's archers - immobile, they reach only what their attack range does from
	 * there. None for an invisibility whose end summons no one, and for what hides no one.
	 * @example
	 * const archersReach = hero.GetAttackRange(enemy) - walk.RevealSummonRadius
	 */
	public get RevealSummonRadius(): number
	/**
	 * Damage the attack that ends the invisibility it brings adds on its target: Vendetta's - a
	 * spell or an item cast ends it short of that, the damage lost. None for an invisibility whose
	 * reveal does nothing to the target, and for what hides no one.
	 * @example
	 * const strikes = walk.RevealStunDuration > 0 || walk.RevealBonusDamage > 0
	 */
	public get RevealBonusDamage(): number
	/**
	 * Whether casting it leaves its caster hidden by an invisibility that ends with an attack or a
	 * cast - Track: most spells and items reveal their caster.
	 * @example
	 * const reveals = hero.IsInvisible && !ability.KeepsInvisibility
	 */
	public get KeepsInvisibility(): boolean
	/** NOTE: @override in child classes */
	public get ShouldBeDrawable(): boolean
	/** Whether its data files it as an ultimate (`ABILITY_TYPE_ULTIMATE`). */
	public get IsUltimate(): boolean
	/**
	 * Whether its data marks it breakable: its modifiers count as off while their source's
	 * passives are (`Modifier.IsPassiveDisabled`). False where the data does not say.
	 */
	public get IsBreakable(): boolean
	/**
	 * Whether its hit breaks the unit, its passives off while its effect lasts - Viper Strike
	 * (`does_break`); one the game breaks with though its data does not say so (Silver Edge's
	 * backstab) is not known.
	 */
	public get Breaks(): boolean
	/**
	 * Whether its first hit lands before the Break it brings (`Breaks`), a passive the Break turns
	 * off still taking that hit - Viper Strike's first tick; one breaking first by default
	 * (Sharpshooter, Silver Edge's backstab).
	 */
	public get HitBeforeBreak(): boolean
	/** Whether its data files it as an attribute bonus (`ABILITY_TYPE_ATTRIBUTES`). */
	public get IsAttributes(): boolean
	/**
	 * Whether it affects an enemy immune to spells: only where its `AbilityImmunityType` is
	 * `SPELL_IMMUNITY_ENEMIES_YES`.
	 */
	public get CanHitSpellImmuneEnemy(): boolean
	/**
	 * Whether it affects an ally immune to spells: unless its `AbilityImmunityType` is
	 * `SPELL_IMMUNITY_ALLIES_NO`, as Aphotic Shield's and Nightmare's are.
	 */
	public get CanHitSpellImmuneAlly(): boolean
	/**
	 * Seconds before a cast of it can be ordered at all, past the order itself: an Invoker spell's
	 * invoke. 0 for most; `Infinity` for one that cannot be readied, which `GetCastTimeline` marks
	 * unreachable. Part of `CastTimeline.PrepareTime`.
	 */
	public get PrepareTime(): number
	/**
	 * Whether it can be used at all: valid, `IsActivated`, and not `IsHidden` unless its data lets it
	 * be cast hidden (`AbilityData.IsCastableWhileHidden`).
	 */
	public get CanBeUsable(): boolean
	/** The unit that carries it; `undefined` while none is known. */
	public get Owner(): Nullable<Unit>
	/**
	 * Its owner's ability whose data lists it among the abilities that ability lays
	 * (`AbilityData.SubAbilityNames`): The Howling Mass for Engorge. `undefined` for most.
	 */
	public get ParentAbility(): Nullable<Ability>
	/**
	 * The spell of the hero its owner belongs to whose blows these are, by name: Bex's tentacle strikes
	 * with a spell of its own for `bex_tendril`, which only sets it down. `undefined` for most.
	 */
	public get StrikesFor(): Nullable<string>
	/** Whether its owner holds Aghanim's Shard; false with no owner. */
	public get OwnerHasShard(): boolean
	/** Whether its owner holds Aghanim's Scepter; false with no owner. */
	public get OwnerHasScepter(): boolean
	/**
	 * How it is cast, as behaviour flags: its data's (`BehaviorOf`) by default; a class names its
	 * own where it is cast otherwise, as Enchant Totem at a point with Aghanim's Scepter.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/**
	 * How an ability of this class is cast, `data` its game data: the data's behaviour, but the
	 * class's own where the data names none - Battle Trance, cast at nothing. Read off the class's
	 * prototype as `TargetTypeOf` is; a class that weighs its unit's state on top (a talent's
	 * point cast) does so in `AbilityBehaviorMask`.
	 */
	public BehaviorOf(data: AbilityData): DOTA_ABILITY_BEHAVIOR
	/** The unit types it may target: its data's, or its class's own (`TargetTypeOf`). */
	public get TargetTypeMask(): DOTA_UNIT_TARGET_TYPE
	/** The teams it may target: its data's, or its class's own (`TargetTeamOf`). */
	public get TargetTeamMask(): DOTA_UNIT_TARGET_TEAM
	/**
	 * The types of unit an ability of this class may target, `data` its game data: the data's,
	 * but the class's own where the data calls them custom - Eul's Scepter takes an enemy hero or
	 * creep and its owner. It reads nothing of a unit, so it answers off the class's prototype
	 * before any unit carries the ability.
	 * @example
	 * const hex = EntityManager.GetConstructorByName<Ability>("item_sheepstick")
	 * const data = AbilityData.GetAbilityByName("item_sheepstick")
	 * const atHeroes =
	 * 	data !== undefined &&
	 * 	hex?.prototype.TargetTypeOf(data).hasMask(DOTA_UNIT_TARGET_TYPE.DOTA_UNIT_TARGET_HERO)
	 */
	public TargetTypeOf(data: AbilityData): DOTA_UNIT_TARGET_TYPE
	/**
	 * The teams an ability of this class may target, `data` its game data: the data's, but the
	 * class's own where the data calls them custom or names too few - Eul's takes enemies, Lion's
	 * Mana Drain allies too. Read off the class's prototype as `TargetTypeOf` is.
	 */
	public TargetTeamOf(data: AbilityData): DOTA_UNIT_TARGET_TEAM
	/**
	 * Whether one its caster may aim at allies may be aimed at the caster too: most may; not
	 * Linken's Sphere, Death Coil, Nether Swap, whose cast at oneself the game refuses. Read off the
	 * class's prototype as `TargetTeamOf` is.
	 */
	public get MayAimAtCaster(): boolean
	/** Its target flags, as its data names them; a class may name its own. */
	public get TargetFlagsMask(): DOTA_UNIT_TARGET_FLAGS
	/**
	 * How a dispel takes off what it lays (`DispelledBy`): its data's, or its class's own
	 * (`DispellableOf`); `SPELL_DISPELLABLE_NONE` where neither says.
	 */
	public get SpellDispellableType(): SPELL_DISPELLABLE_TYPES
	/**
	 * How a dispel takes off what an ability of this class lays, `data` its game data: the data's,
	 * or, where that marks nothing, that of the ability whose effect holds for it
	 * (`HoldingAbility`); a class names its own where neither says. Read off the class's prototype
	 * as `TargetTypeOf` is.
	 */
	public DispellableOf(data: AbilityData): SPELL_DISPELLABLE_TYPES
	/**
	 * Which pools its special values raise: `HP` for a strength or health bonus, `Mana` for an
	 * intellect or mana one, `All` for a bonus to all stats.
	 */
	public get BonusStatsMask(): EDOTASpecialBonusStats
	/** Damage at its level before any amplification or reduction (`GetBaseDamageForLevel`). */
	public get AbilityDamage(): number
	/**
	 * Its kind as its data files it: basic, ultimate, attributes or hidden; `ABILITY_TYPE_BASIC`
	 * where the data names none.
	 */
	public get AbilityType(): ABILITY_TYPES
	/** Whether its data marks it innate (`Innate`). */
	public get IsInnate(): boolean
	/**
	 * Whether what it lays may be dispelled: false only where its data marks it
	 * `SPELL_DISPELLABLE_NO`, so one the data does not mark counts as dispellable here, unlike in
	 * `DispelledBy`.
	 */
	public get IsDispellable(): boolean
	/**
	 * Whether it is an innate kept out of drawing (`ShouldBeDrawable`): one in the innate UI
	 * (`IsUIInnate`), or an innate tied to another ability (`DependentOnAbility`).
	 */
	public get IsInnateHidden(): boolean
	/** Radius the shape ends with: the wide end of a cone when the class names it, the radius otherwise. */
	public get EndRadius(): number
	/**
	 * Degrees its cone spans when it is a circular sector of `Radius` round its caster, a cleave's
	 * swing; 0 for a cone that widens along its length to `EndRadius`.
	 */
	public get SectorAngle(): number
	/**
	 * Whether a cast at nothing takes only what its caster has before him, and turns him nowhere:
	 * Horn Toss. False for one that takes what is all round him.
	 */
	public get TakesAhead(): boolean
	/**
	 * Seconds a unit its cast sets rolling takes to turn over once, its position circling the
	 * centre it rolls on (`ThreatRoll`); 0 for one whose position is that centre.
	 */
	public get RollPeriod(): number
	/**
	 * The end radius one projectile of it widens to: its `EndRadius` for a cast that widens, its own
	 * `ProjectileRadius` for any other, such as a cannonball of Ghostship. A cast whose width is the
	 * spread of several projectiles keeps each to its own radius: Earth Spike's cone of spikes,
	 * March of the Machines' robots.
	 */
	public get ProjectileEndRadius(): number
	/**
	 * Seconds within which one wave of its projectiles is launched, when each tick of its damage
	 * over time flies as a wave of its own: a projectile of it carries its blow alone, and a unit
	 * takes one of a wave. Multishot's arrows; 0 for the rest.
	 */
	public get WaveSpan(): number
	/**
	 * The radius one projectile of it hits with: its `Radius` for most; less for a cast whose
	 * width is the spread of its many projectiles - March of the Machines, `radius` across, sends
	 * robots of `collision_radius` each.
	 * @example
	 * const width = 2 * (projectile.Ability?.ProjectileRadius ?? 0)
	 */
	public get ProjectileRadius(): number
	/**
	 * The radius round the point it is cast at in which it seeks the unit it strikes - Lightning
	 * Bolt cast at the ground strikes the nearest enemy hero within `spread_aoe` of the point; none
	 * for most.
	 */
	public get SeekRadius(): number
	/**
	 * Seconds of its cast point, rounded up to a tick: the server's `OverrideCastPoint` when it
	 * sends one, else its owner's attack point for a cast as an attack, else its data's cast point
	 * at its level changed by its owner's cast time modifiers.
	 */
	public get CastPoint(): number
	/**
	 * Seconds from the end of its cast point to its effect, rounded up to a tick
	 * (`GetBaseActivationDelayForLevel`); 0 for most.
	 */
	public get ActivationDelay(): number
	/**
	 * `CastPoint` of a cast at `target`: the same but for one the game times by what it is cast at -
	 * Enchant Totem's leap goes at once, Firesnap Cookie takes longer fed to Snapfire herself.
	 * @example
	 * const goesOff = GameState.RawGameTime + totem.CastPointAt(spot)
	 */
	public CastPointAt(_target: Unit | Vector3): number
	/**
	 * `ActivationDelay` of a cast at `target`: the same but for one that acts later by what it is
	 * cast at - Enchant Totem's leap strikes as it lands.
	 */
	public ActivationDelayAt(_target: Unit | Vector3): number
	/**
	 * Seconds what the effect sends out as it activates flies homing on the units it took then -
	 * Starstorm's stars: those are judged where they stand as it activates and hit this much later
	 * wherever they went. Part of the cast's `TravelTime`; zero for an effect that hits what it
	 * covers.
	 */
	public get HomingTime(): number
	/** Seconds its channel lasts at its level; 0 for one that does not channel. */
	public get MaxChannelTime(): number
	/** Seconds the channel has run since it started. */
	public get ChannelTime(): number
	/**
	 * Seconds left until the channel runs its full time, from now - not a game time, despite the
	 * name; zero once it is over.
	 */
	public get ChannelEndTime(): number
	/** Charges it holds at most at its level; 0 for one without charges. */
	public get MaxCharges(): number
	/** Seconds a charge takes to come back at its level; 0 for one without charges. */
	public get MaxChargeRestoreTime(): number
	/**
	 * Damage type it deals: its data's, or its class's own (`DamageTypeOf`); `DAMAGE_TYPE_NONE`
	 * where neither names one.
	 */
	public get DamageType(): DAMAGE_TYPES
	/**
	 * What type of damage an ability of this class deals, `data` its game data: the data's, but
	 * the class's own where the data names none - Dagon, Shiva's Guard. Read off the class's
	 * prototype as `TargetTypeOf` is; a class that weighs its unit's state on top does so in
	 * `DamageType`.
	 */
	public DamageTypeOf(data: AbilityData): DAMAGE_TYPES
	/**
	 * The kind of damage its projectile on its way to `target` deals: its own (`DamageType`) but for one
	 * thrown beside its cast, such as the shard of a unit dead under Hypothermia.
	 */
	public ProjectileDamageType(_target: Unit): DAMAGE_TYPES
	/** Its id in the game data; -1 where the game gives it none. */
	public get ID(): number
	/**
	 * Whether it is channelling now: started (`ChannelStartTime`) and within `MaxChannelTime`, or
	 * for a channel its data gives no length, until the game ends it.
	 */
	public get IsChanneling(): boolean
	/**
	 * Whether its channel goes on through any cast of another spell or item of its caster's -
	 * Sinister Gaze with Aghanim's Scepter; a walk, an attack or a stop still ends it. Any other
	 * channel goes on through a cast that keeps it (`KeepsChannel`).
	 * @example
	 * const castsNow = channel.ChannelTakesCasts || blast.KeepsChannel(target)
	 */
	public get ChannelTakesCasts(): boolean
	/**
	 * Whether its cast at `target` leaves the channel its owner is in going: one that ignores
	 * channels (`IGNORE_CHANNEL`), and for an owner whose casts do
	 * (`Unit.CastsIgnoreChanneling`) any but another channel and one at nothing that is neither
	 * instant (`IMMEDIATE`) nor a toggle, such as Manta Style. None does out of cast range: the
	 * owner walks there first.
	 * @param target The unit or the point it is cast at; none for one in cast range.
	 */
	public KeepsChannel(target?: Entity | Vector3): boolean
	/**
	 * Whether the cast strikes nobody and keeps its caster from striking until it is over, as
	 * Cogliacci's while he sets out his boxes. `Unit.OpenUntil` tells when such a cast ends.
	 */
	public get LeavesCasterOpen(): boolean
	/**
	 * Whether it is in its cast point now: the server shows it in one, begun no more than
	 * `CastPoint` ago (`IsInAbilityPhaseChangeTime`).
	 */
	public get IsInAbilityPhase(): boolean
	/**
	 * Whether it was cast and its owner winds up before it lands, past its cast point and its
	 * cooldown begun: an order to the owner now cuts it short and gives the cooldown back - Hoof
	 * Stomp. The owner is busy with it as in a cast point (`Unit.IsInAbilityPhase`). None for most.
	 * @example
	 * const busy = stomp.IsInAbilityPhase || stomp.IsWindingUp
	 */
	public get IsWindingUp(): boolean
	/**
	 * Seconds its owner winds up after the cast point (`IsWindingUp`): the least a cast ordered now
	 * keeps it from walking off beyond `CastPoint`, unless a walk steers it (`SteeredInWindup`) -
	 * Starbreaker's spin. 0 for most.
	 * @example
	 * const held = spell.CastPoint + (spell.SteeredInWindup ? 0 : spell.WindupTime)
	 */
	public get WindupTime(): number
	/**
	 * Whether a walk order to its owner in its windup (`IsWindingUp`) steers the windup rather
	 * than cutting it short: the owner walks on with it where ordered - Starbreaker with the Shard.
	 * None for most.
	 */
	public get SteeredInWindup(): boolean
	/**
	 * Seconds its cooldown runs in full: `MaxChargeRestoreTime` for one with charges, else the
	 * length of its current cooldown as the server sends it.
	 */
	public get CooldownLength(): number
	/** Whether its cooldown is over: `Cooldown` is 0. */
	public get IsCooldownReady(): boolean
	/** Whether it is learned, off cooldown, and its owner can pay for it (`IsManaEnough`). */
	public get IsReady(): boolean
	/**
	 * Mana cost before its owner's reductions: the larger of what the server sends
	 * (`NetworkedManaCost`) and its data's at its level.
	 */
	public get BaseManaCost(): number
	/**
	 * What a cast of it costs its owner now: `BaseManaCost`, cut by the owner's magic resistance
	 * for an owner that pays mana costs in health (`GetHealthCost`), then by the owner's mana cost
	 * reductions (`GetManaCostModifier`).
	 */
	public get ManaCost(): number
	/**
	 * Health a cast of it costs: its data's at its level (`GetBaseHealthCostForLevel`), as Soul
	 * Ring's and Blood Grenade's; a class names its own, as Death Coil and Soul Rip do. A mana cost
	 * its owner pays in health is `ManaCost`.
	 */
	public get HealthCost(): number
	/**
	 * Damage one blow of it deals its own owner, past the owner's resistances, when that is another
	 * than it deals others: Life Break's price, a share of Dark Pact's pulse; 0 for one with none of
	 * its own.
	 */
	public get SelfDamage(): number
	/**
	 * Health a cast of it takes off its owner without an `entity_hurt` of the game: its data's
	 * (`GetBaseHealthCostForLevel`), its mana cost, for an owner that pays that in health
	 * (`Unit.ManaCostToHPFactor`), and what its class adds.
	 */
	public get SilentHealthCost(): number
	/**
	 * Health `healed` gets for a blow of `damage` the ability has dealt `target`, by its own rule and
	 * apart from its owner's spell lifesteal (`Unit.HealthStolen`); none by default.
	 */
	public HealFromBlow(_healed: Unit, _target: Unit, _damage: number): number
	/** Whether Aghanim's Scepter grants it, as its data says. */
	public get IsGrantedByScepter(): boolean
	/** Whether Aghanim's Shard grants the ability. */
	public get IsGrantedByShard(): boolean
	/** Whether it is an item: its name starts with `item_`. */
	public get IsItem(): boolean
	/**
	 * Hero levels between two of its upgrades: `LevelsBetweenUpgradesOverride` when the server
	 * sets one, else its data's, which is 6 for an ultimate and 2 for another where the data names
	 * none.
	 */
	public get LevelsBetweenUpgrades(): number
	/**
	 * Hero level its next point needs, as Panorama's `Abilities.GetHeroLevelRequiredToUpgrade`
	 * gives it: `RequiredLevel`, then `LevelsBetweenUpgrades` more for each level it has, less, in
	 * a custom game or an event, the levels the server adds to a basic or ultimate one over its
	 * data's top level - the Dark Carnival's fourth ultimate level comes at 18. `Infinity` at
	 * `MaxLevel` and for a hidden one; not a talent's (`IsTalent`), whose talent row sets it. The
	 * server may still refuse the point: the Dark Carnival takes none before the door prize.
	 * @example
	 * const learnable = hero.AbilityPoints > 0 && hero.Level >= ability.HeroLevelToUpgrade
	 */
	public get HeroLevelToUpgrade(): number
	/** Whether it is one of its owner's talents (`UnitData.Talents`). */
	public get IsTalent(): boolean
	/**
	 * Its top level: `MaxLevelOverride` when the server sets one, else its data's, which is 3 for
	 * an ultimate and 4 for another where the data names none.
	 */
	public get MaxLevel(): number
	/**
	 * Hero level its first point needs, as its data says; 6 for an ultimate and 1 for another
	 * where the data does not say.
	 */
	public get RequiredLevel(): number
	/** Name of the cooldown group it shares with others; its own name for one in no group. */
	public get SharedCooldownName(): string
	/** Name of the ability its data makes it depend on; empty for none. */
	public get DependentOnAbility(): string
	/**
	 * How it treats units immune to spells, as its data says (`CanHitSpellImmuneEnemy`,
	 * `CanHitSpellImmuneAlly`); `SPELL_IMMUNITY_NONE` where the data does not say.
	 */
	public get AbilityImmunityType(): SPELL_IMMUNITY_TYPES
	/**
	 * Positions of the bits set in its data's target flags, lowest first; a class's own flags
	 * (`TargetFlagsMask`) are not read here.
	 */
	public get TargetFlags(): number[]
	/**
	 * Positions of the bits set in its data's target teams, lowest first; a class's own teams
	 * (`TargetTeamMask`) are not read here.
	 */
	public get TargetTeam(): number[]
	/**
	 * Positions of the bits set in its data's target types, lowest first; a class's own types
	 * (`TargetTypeMask`) are not read here.
	 */
	public get TargetType(): number[]
	/** Path of its icon: its data's, or its `_secondary` icon while `AltCastState` is on. */
	public get TexturePath(): string
	/** Whether it is passive (`DOTA_ABILITY_BEHAVIOR_PASSIVE` in `AbilityBehaviorMask`). */
	public get IsPassive(): boolean
	/**
	 * Whether a cast of it comes as an attack (`DOTA_ABILITY_BEHAVIOR_ATTACK`): Walrus Punch, Frost
	 * Arrows - none of it lands on a unit immune to attacks.
	 */
	public get IsAttack(): boolean
	/**
	 * Seconds its effect stands on the ground once it lands, hurting the units inside: the
	 * duration of its damage over time when that lands only in its area
	 * (`DamageTicks.WhileInArea`), at its level. Macropyre, Shrapnel; `Infinity` for Rot. 0 for an
	 * ability that lays no field.
	 */
	public get LingersFor(): number
	/**
	 * Seconds from its first blow on a unit that it goes on hurting it anew, each later blow finding
	 * the unit where it is then: while its field stands (`LingersFor`), or till the last of a series
	 * of strikes, as Swashbuckle's. A state that keeps off a blow and ends within them spares only a
	 * part of the damage. 0 for one that strikes once, whatever a debuff it lays deals after.
	 */
	public get StrikesOnFor(): number
	/**
	 * How far from its caster its blows may strike by chance past the area it is said to take
	 * (`AOERadius`): Freezing Field's farthest explosions. A way out of it lands past them where one
	 * goes that far (`Unit.BlinkEscape`). 0 for an ability that strikes nobody past its area.
	 */
	public get StrayReach(): number
	/**
	 * Seconds its effect, once it has landed, goes on taking a unit in its area that a state of
	 * `states` kept it off as it landed: Chronosphere, a Sticky Snare that waits for whoever comes.
	 * What it does to the unit then is its hold as ever (`GetAppliedDuration`), though never past its
	 * own end. 0 for one that lands once, as most do.
	 */
	public StandsFor(_states: bigint): number
	/**
	 * Whether its effect is a field standing on the ground (`LingersFor`) - at its level, or at its
	 * first while it is not learned: Macropyre, Rot, Nethertoxin. Read off a unit's ability.
	 */
	public get LaysField(): boolean
	/**
	 * Whether a cast of it leaves a damage over time on an enemy that goes on wherever it walks: its
	 * own (`DamageOverTime`), or one beside its field's (`BesideOverTime`) - Liquid Frost only with a
	 * talent, Flame Guard none. At its level, or at its first while it is not learned; read off a
	 * unit's ability.
	 */
	public get LaysTicks(): boolean
	/**
	 * Whether the field it lays (`LaysField`) stands for as long as its caster keeps it, not for a
	 * time of its own: Chakram spins until Timbersaw calls it back or his mana runs out, so its
	 * `LingersFor` is only the longest the mana would pay for. Read off the class's prototype; none
	 * for most.
	 */
	public get KeepsField(): boolean
	/**
	 * Mana a second the field its caster keeps (`KeepsField`) takes of him while it stands: Chakram's
	 * spin; 0 for one that takes none.
	 * @example
	 * const seconds = hero.Mana / chakram.FieldUpkeep
	 */
	public get FieldUpkeep(): number
	/**
	 * Whether its effect comes with its caster's attack other than as a cast as an attack
	 * (`IsAttack`): the swing out of a buff of his - Meld. Read off the class's prototype; none for
	 * most.
	 */
	public get RidesAttack(): boolean
	/**
	 * Whether its caster attacks the unit it holds all through the hold, which is what hurts there:
	 * Duel - a unit immune to attacks takes none of it, and nobody wins. Read off the class's
	 * prototype; none for most.
	 */
	public get AttacksHeld(): boolean
	/**
	 * Whether what it deals is an attack of its caster's to the game though its cast is none
	 * (`IsAttack`): Omnislash's slashes, Stifling Dagger, Sleight of Fist - what takes only attacks
	 * takes it too (`BarrierOfAttacks`). Not one that adds an attack to a blow of its own, by a
	 * talent or so. Read off the class's prototype; none for most.
	 */
	public get StrikesAsAttack(): boolean
	/**
	 * Whether its blow lands though the attack that carries it fails: Lightning Hands and Liquid Fire
	 * go off at a unit immune to attacks, past a miss, and at once as a dodge takes the projectile
	 * off (`DodgesFirst`). Read off the class's prototype; none for most, lost with their attack.
	 */
	public get StrikesOnMiss(): boolean
	/**
	 * Whether the swing its caster begins now carries it, `gesture` being the gesture the swing
	 * came with this tick. By default a cast as an attack (`IsAttack`) that is ready (`IsReady`),
	 * with autocast on, toggled on as Lightning Hands is, or the swing playing its data's
	 * `AbilityData.CastAnimation`, as Walrus Punch's does. A class whose effect rides the swing
	 * another way (`RidesAttack`) says when.
	 */
	public RidesSwing(gesture: Nullable<GameActivity>): boolean
	/**
	 * Whether the swing that carries it may show nothing of it (`RidesSwing`), an enemy's then seen
	 * as it flies, if at all: cast by hand with its autocast off, as Frost Arrows or Leech Seed, or
	 * out of sight, as Meld. By default one that names its projectile (`NamesProjectile`). Read off
	 * the class's prototype.
	 */
	public get SwingUnseen(): boolean
	/**
	 * Whether its effect carries the unit it lands on somewhere - a push, a pull, a swap, a return:
	 * Force Staff and Hurricane Pike cast at an enemy, Harpoon, Nether Swap, X Marks the Spot,
	 * Reality Rift. Where to is `MotionOn` for the classes that know it. None for most.
	 */
	public get MovesTarget(): boolean
	/**
	 * Whether what it carries (`MovesTarget`) comes toward its caster - a pull: Catchy Lick,
	 * Harpoon. It takes an ally out of a spell on the ground, and no enemy out of his own reach of the
	 * caster.
	 */
	public get PullsTarget(): boolean
	/**
	 * Seconds the unit `target` its effect lands on is carried off (`MovesTarget`): a push's or a
	 * pull's travel, a mark's wait before it sets the unit back; none for an instant swap, and for
	 * an ability that moves no one.
	 */
	public MovesTargetFor(_target: Unit): number
	/**
	 * Whether a cast of it at a unit of its caster's side lays its effect on his enemies within its
	 * `Radius` of that unit: Purification, Shadow Wave, Firesnap Cookie where the unit lands. None
	 * for most - a radius may count units round the target (Soul Rip) and hit no one.
	 */
	public get HitsAroundTarget(): boolean
	/**
	 * Whether the area a cast of it lays round its caster goes where he goes for as long as it
	 * lasts, so it hits whoever he reaches in that time rather than who stood within its `Radius`
	 * at the cast: The Howling Mass. False for most.
	 */
	public get AreaMovesWithCaster(): boolean
	/**
	 * Seconds from its landing on `target` that nothing heals that unit (`Unit.HealingDisabledUntil`),
	 * its status resistance weighed: Ice Blast's frostbite, Doom; 0 for most.
	 */
	public StopsHealingFor(_target: Unit): number
	/**
	 * What a unit beside the one it is cast at takes of it (`TakesBeside`), a part of it
	 * (`HurtOf`), when that is not what the unit it is cast at does: the slams of Pulverize and
	 * their ministuns rather than its hold. `undefined`, the default, for one that does the same.
	 */
	public get Beside(): Nullable<IThreatAbility>
	/**
	 * What a cast of it does to the units it strikes (`HurtOf`), when that is not what the ability is
	 * counted for: Power Cogs is cast round an enemy to shut it in and throws back those outside.
	 * The ability itself for the rest.
	 */
	public get CastHurt(): IThreatAbility
	/**
	 * Where a cast of it by `caster` strikes `start` seconds from now, when that is not the area it is
	 * cast for (`GetShapeTimeline`); `undefined` for the rest.
	 */
	public GetCastShapeTimeline(_caster: Unit, _start: number): Nullable<IShapeTimeline>
	/**
	 * Whether its effect, cast at `centre`, lands on a unit of hull `hull` at `position` with it, an
	 * enemy of its caster: within `SplashRadius` of `centre` by default; a class whose effect takes
	 * others says so: those along the way to `centre`, those round a ward it is cast at.
	 */
	public TakesBeside(centre: Unit, position: Vector3, hull: number): boolean
	/**
	 * Radius round the spot its caster casts it from that a cast of it at a point strikes too, as it
	 * goes off: the blast Queen of Pain leaves behind her Blink with the Shard; 0 for most.
	 */
	public get DepartureRadius(): number
	/**
	 * The radius round the unit it is cast at within which its effect lands on its caster's other
	 * enemies too, the moment it lands on that unit: its `Radius` when the game's data calls the
	 * cast at a unit an area (`DOTA_ABILITY_BEHAVIOR_AOE`: Storm Hammer, Unstable Concoction, Toss).
	 * None for the rest - the radius of a cast at a unit may be how far it jumps on from it (Mystic
	 * Snake, Chain Frost), each jump an effect of its own (`JumpRadius`). Its `Radius` too for a
	 * cast at a unit of its side that hits round it (`HitsAroundTarget`).
	 */
	public get SplashRadius(): number
	/**
	 * Radius round where its blow goes off within which it takes its caster's enemies: its `Radius`
	 * by default. A class whose blow is a part of its own (`StrikesEnemies`) names that part's: the
	 * blast of Reactive Tazer as its charge ends; one whose projectiles set out from round its
	 * caster, how far from him they strike: The Swarm.
	 */
	public get StrikeRadius(): number
	/**
	 * Whether its effect lands on every enemy hero of its caster's wherever they stand, with its
	 * radius the largest there is (Thundergod's Wrath, Global Silence), or on every one that bears
	 * its mark (Shadow Poison Release): no walk, move or fade gets out of it. Read off the class's
	 * prototype; none for most.
	 */
	public get HitsEveryEnemy(): boolean
	/** Whether it cannot be learned (`DOTA_ABILITY_BEHAVIOR_NOT_LEARNABLE`). */
	public get IsNotLearnable(): boolean
	/** Whether it is cast at nothing (`DOTA_ABILITY_BEHAVIOR_NO_TARGET`). */
	public get NoTarget(): boolean
	/**
	 * Whether its behaviour carries `DOTA_ABILITY_BEHAVIOR_IGNORE_BACKSWING`; `CastBackswing` does
	 * not read it.
	 */
	public get IgnoreBackSwing(): boolean
	/** Whether its behaviour puts it in the innate UI (`DOTA_ABILITY_BEHAVIOR_INNATE_UI`). */
	public get IsUIInnate(): boolean
	/**
	 * Seconds until its next charge comes back, counted down from what the server last sent
	 * (`CooldownRestoreTime`); 0 once it is due.
	 */
	public get CooldownRestore(): number
	/**
	 * Seconds until the server takes a cast of it. The server counts a cooldown down in steps
	 * (`CooldownStep`) and takes a cast only once a count reads 0: a count it showed above 0, however
	 * little, holds until its next one, a step later. It counts at times of its own, the first count
	 * as soon as a tick after the start, so a count may read 0 up to a step before the cooldown is
	 * over by its length: a cast that comes before that is refused, so it holds till then.
	 */
	public get Cooldown(): number
	/**
	 * Game time its cooldown ends (`Cooldown`): ahead while it runs, the time it ended once it is
	 * over - what tells whether an attack begun before now had it ready.
	 */
	public get CooldownEndsAt(): number
	/**
	 * Cooldown left as a percent: of `MaxChargeRestoreTime` while a charge comes back with none
	 * left, else of `MaxCooldown`; 0 when that is 0.
	 */
	public get CooldownPercent(): number
	/** `CooldownPercent` as a fraction: 0.5 for half. */
	public get CooldownPercentDecimal(): number
	/**
	 * Seconds left of its effect from its last cast: `MaxDuration` less the time since
	 * `CastStartTime`; 0 once over. Not a cooldown, despite the name.
	 */
	public get CooldownDuration(): number
	/** `CooldownDuration` as a percent of `MaxDuration`; 0 when that is 0. */
	public get CooldownDurationPercent(): number
	/** `CooldownDurationPercent` as a fraction: 0.5 for half. */
	public get CooldownDurationPercentDecimal(): number
	/** Always 0: no class overrides it. A modifier's stacks are `Modifier.StackCount`. */
	public get StackCount(): number
	/**
	 * Speed of what it sends out, in units a second: for a cast as an attack its owner's attack
	 * projectile speed, 0 when the owner is melee and its blow lands with no flight, else what its
	 * class names (`GetBaseSpeedForLevel`); 0 for most.
	 */
	public get Speed(): number
	/**
	 * Whether what it sends out takes time to get anywhere: it has a `Speed`, and none past any
	 * travel (`Number.MAX_SAFE_INTEGER`: Astral Step, Global Silence).
	 */
	public get Travels(): boolean
	/** How long its effect lasts: a Pit of Malice stands 12 s, whatever it roots a unit for. */
	public get MaxDuration(): number
	/**
	 * Seconds its effect holds a unit it hits, before status resistance: how long a stun, a root, a
	 * lift of it lasts on the unit - a Pit of Malice roots 1.8 s while it stands 12 s
	 * (`MaxDuration`). The hold of `HoldingAbility` when another ability of its owner holds for it.
	 */
	public get AppliedDuration(): number
	/** Seconds of its cooldown at its level, before its owner's cooldown reduction. */
	public get MaxCooldown(): number
	/** Cast range at its level before its owner's bonuses (`GetBaseCastRangeForLevel`). */
	public get BaseCastRange(): number
	/**
	 * Cast range now: its owner's attack range for a cast as an attack, else
	 * `GetCastRangeForLevel` at its level with the owner's cast range bonus. 0 with no owner, or
	 * with no range of its own.
	 */
	public get CastRange(): number
	/**
	 * The farthest the caster's middle may stand from `target`'s to cast at it from where it is:
	 * within cast range of its edge for a cast at a unit, of its middle for one at a point aimed
	 * there; for one cast at nothing, the radius around the caster its effect takes, to the
	 * target's edge - `Infinity` for one that takes none, and for one cast anywhere on the map.
	 * @example
	 * const reach = Math.min(meteor.ReachOf(target), blast.ReachOf(target))
	 * const stand = target.Position.Extend2D(hero.Position, reach)
	 */
	public ReachOf(target: Unit): number
	/**
	 * The farthest the caster's middle may stand from `target`'s for what the cast lays on a unit to
	 * take it: as far as it reaches (`ReachOf`), less for one whose blow goes farther than its hold -
	 * Echo Slam.
	 */
	public HoldReachOf(target: Unit): number
	/**
	 * Radius of its area at its level (`GetBaseAOERadiusForLevel`); 0 for one without, which has
	 * no shape.
	 */
	public get AOERadius(): number
	/**
	 * The second radius of an area that changes size, at its level
	 * (`GetBaseMinAOERadiusForLevel`): Tame the Beasts' `end_width`. 0 for most.
	 */
	public get MinAOERadius(): number
	/**
	 * How far its shape reaches from its caster (`CanHit`): `CastRange` by default; a class adds
	 * what lies past it, as Earth Spike does, or names its radius, as Scream of Pain does.
	 */
	public get SkillshotRange(): number
	/**
	 * Whether a cast of it may be aimed past its `CastRange`: Blink Dagger, Waning Rift. False for
	 * most.
	 */
	public get IsCastRangeFake(): boolean
	/**
	 * Whether a cast of it at a point goes from where its caster stands at a unit past its
	 * `CastRange` its area still takes: placed at the edge of the range, with no walk into it.
	 * `GetCastTimeline` counts no approach for a unit it takes so as it lands. False for most.
	 * @example
	 * const farthest = blast.CastsAtEdge ? blast.CastRange + blast.AOERadius : blast.CastRange
	 */
	public get CastsAtEdge(): boolean
	/**
	 * Whether a cast of it at nothing goes the way its caster faces, so the caster turns toward
	 * the target first: Shadowraze, Echo Slash, Leap. False for most.
	 */
	public get UsesRotation(): boolean
	/**
	 * Whether its caster turns toward what it is cast at before the cast starts - the game's
	 * `RequiresFacing`; most do. A class that goes the way the caster stands says so: Torrent,
	 * Sticky Napalm, Dark Portal, Burning Army always; Nyx Assassin's spells while he is burrowed;
	 * Sleight of Fist and Fire Remnant while Ember Spirit bears `modifier_ember_spirit_fire_remnant`.
	 * @example
	 * const turn = ability.RequiresFacing ? hero.TurnTimeNew(point, false) : 0
	 */
	public get RequiresFacing(): boolean
	/** Charges it holds now, as the server last sent them. */
	public get CurrentCharges(): number
	public set CurrentCharges(newVal: number)
	/** One plus its owner's spell amplification against any target (`SpellAmplifyOn`). */
	public get SpellAmplify(): number
	/**
	 * One plus the spell amplification of its damage on `target`, or against any target without
	 * one, since some counts only against some targets (Partisan's Brand). 1 with no owner; a
	 * spell taken by Spell Steal adds the steal's bonus.
	 */
	public SpellAmplifyOn(target?: Unit): number
	/**
	 * Where its projectile leaves its owner's model standing at `pos` facing `ang`: its
	 * `ProjectileAttachment` in its cast animation a tick before the cast point ends, the model at
	 * `scale` (the owner's by default). `pos` itself with no owner.
	 */
	public GetProjectileStartingPosition(pos: Vector3, ang: QAngle, scale?: number): Vector3
	/**
	 * Seconds of its cooldown at `level` by its data's `AbilityCooldown`, with what its owner holds
	 * where the data ties a bonus to it (`GetSpecialValue`); no cooldown reduction. 0 at level 0.
	 */
	public GetMaxCooldownForLevel(level: number): number
	/**
	 * Seconds a charge takes to come back at `level` by its data's `AbilityChargeRestoreTime`, with
	 * what its owner holds where the data ties a bonus to it. 0 at level 0 and without charges.
	 */
	public GetChargeRestoreTimeForLevel(level: number): number
	/**
	 * Charges it holds at most at `level` by its data's `AbilityCharges`, with what its owner
	 * holds where the data ties a bonus to it. 0 at level 0 and without charges.
	 */
	public GetMaxChargesForLevel(level: number): number
	/**
	 * Seconds its effect lasts at `level` (`MaxDuration`): its data's `AbilityDuration` by
	 * default, the class's formula where it has one.
	 */
	public GetMaxDurationForLevel(level: number): number
	/**
	 * The longest its effect lasts (`MaxDuration` at its best) by its game data `data`: at the top
	 * level, with every bonus the data names (Aghanim's Scepter, Shard, talents) but a facet's. It
	 * reads nothing of a unit, so it answers off the class's prototype before any unit carries it.
	 * @example
	 * const pit = EntityManager.GetConstructorByName<Ability>("abyssal_underlord_pit_of_malice")
	 * const data = AbilityData.GetAbilityByName("abyssal_underlord_pit_of_malice")
	 * const stands = data === undefined ? 0 : (pit?.prototype.MaxDurationOf(data) ?? 0)
	 */
	public MaxDurationOf(data: AbilityData): number
	/** Seconds its effect holds a unit it hits at `level`, before status resistance. */
	public GetAppliedDurationForLevel(level: number): number
	/**
	 * The longest its effect holds a unit it hits (`AppliedDuration` at its best) by its game data
	 * `data`: at the top level, with every bonus the data names, at the most a distance-scaled hold
	 * reaches. One whose hold is another ability's (Enchant Totem's stun is Aftershock's) answers
	 * by that ability's data. Read off the class's prototype; 0 when the data does not say.
	 * @example
	 * const impale = EntityManager.GetConstructorByName<Ability>("lion_impale")
	 * const data = AbilityData.GetAbilityByName("lion_impale")
	 * const stun = data === undefined ? 0 : (impale?.prototype.AppliedDurationOf(data) ?? 0)
	 */
	public AppliedDurationOf(data: AbilityData): number
	/**
	 * Seconds of its cast point at `level` by its data's `AbilityCastPoint`, before its owner's
	 * cast time modifiers (`CastPoint`).
	 */
	public GetBaseCastPointForLevel(level: number): number
	/**
	 * Damage at `level` before any amplification or reduction: its data's `AbilityDamage` by
	 * default, the value its class names otherwise.
	 */
	public GetBaseDamageForLevel(level: number): number
	/** Mana cost at `level` by its data's `AbilityManaCost`, before its owner's reductions. */
	public GetBaseManaCostForLevel(level: number): number
	/** Health cost at `level` by its data's `AbilityHealthCost`; 0 for one that costs none. */
	public GetBaseHealthCostForLevel(level: number): number
	/**
	 * Cast range at `level` by its class's reckoning, before its owner's bonuses: what `CastRange`
	 * starts from. `GetBaseCastRangeForLevel` by default.
	 */
	public GetCastRangeForLevel(level: number): number
	/**
	 * Cast range at `level` by its data's `AbilityCastRange`, before its owner's bonuses; a class
	 * names another value where its range is not that. 0 at level 0.
	 */
	public GetBaseCastRangeForLevel(level: number): number
	/** Delay between the cast point and the effect; a class names the key value it comes from. */
	public GetBaseActivationDelayForLevel(_level: number): number
	/** Projectile speed; a class names the key value it comes from. */
	public GetBaseSpeedForLevel(_level: number): number
	/** Radius of the shape; a class names the key value it comes from, and without one the ability has no shape. */
	public GetBaseAOERadiusForLevel(_level: number): number
	/** The second radius of an area that changes size, at `level`; a class names its key value. */
	public GetBaseMinAOERadiusForLevel(_level: number): number
	/** Flight distance of the effect when it is not the cast range; a class names the key value it comes from. */
	public GetBaseRangeForLevel(_level: number): number
	/**
	 * Seconds its channel lasts at `level` by its data's `AbilityChannelTime`; 0 for one that does
	 * not channel.
	 */
	public GetBaseChannelTimeForLevel(level: number): number
	/**
	 * Seconds from an order now to the end of its cast point (`CastDelay`), with its owner's turn
	 * toward `unit` first, the flags passed on to `Unit.TurnTimeNew`. No turn for a cast at nothing
	 * or at the owner, for one that needs no facing, or with no `unit`; 0 with no owner.
	 */
	public GetCastDelay(unit?: Unit | Vector3, movement?: boolean, directionalMovement?: boolean, currentTurnRate?: boolean): number
	/**
	 * Seconds from an order now to its effect landing at `unit`: turn, cast point, activation and
	 * flight (`GetCastTimeline`) and `GameState.InputLag`. No walk into range and no wait on the
	 * caster or the cursor; a unit is taken where it stands. The flags shape the turn.
	 */
	public GetHitTime(unit: Unit | Vector3, movement?: boolean, directionalMovement?: boolean, currentTurnRate?: boolean): number
	/**
	 * The displacement the ability's effect carries `target` through when it hits it at the game
	 * time `hitTime`, cast from `from` toward `toward`: a knockback, a pull. `undefined` for an
	 * ability that moves nothing, which is most. A caster tells the unit with `ExpectMotion` while
	 * its cast is on the way, so what lands after the push is aimed where the push leaves the
	 * target.
	 * @example
	 * const push = blast.MotionOn(enemy, hero.Position, enemy.Position, landsAt)
	 * if (push !== undefined) {
	 * 	enemy.ExpectMotion(push)
	 * }
	 */
	public MotionOn(_target: Unit, _from: Vector3, _toward: Vector3, _landsAt: number): Nullable<Motion>
	/**
	 * The points a cast of it is aimed at to move its caster, where a point of its own choosing
	 * will not do: Reality's illusions, each taking Spectre to it; the spots round Sniper a
	 * Concussive Grenade throws him back from. Where a cast at one sets the caster down is
	 * `MotionOn` toward it. None for one that goes where it is aimed.
	 * @example
	 * const spots = reality.MovesTo(spectre) ?? []
	 */
	public MovesTo(_caster: Unit): Nullable<readonly Vector3[]>
	/**
	 * The percent more move speed a cast of it gives `caster` - a buff to walk out on: Guardian
	 * Sprint, Phase Boots, Scorched Earth (`Unit.MoveSpeedWith`, `Unit.Escape`); none for most, nor
	 * for one whose cast takes longer than its speed wins back: Surge, Shapeshift.
	 * @example
	 * const faster = hero.MoveSpeedWith(boots.SpeedsUp(hero))
	 */
	public SpeedsUp(_caster: Unit): number
	/**
	 * Whether a cast of it takes its caster onto a tree, not onto open ground: Tree Dance perches on
	 * it (`TreeToward`), Timber Chain fells it where he comes down. None for most.
	 */
	public get MovesOntoTrees(): boolean
	/**
	 * The tree a cast of it toward `toward` takes its caster onto - a leap cast at a tree, Tree
	 * Dance: the one it may be cast at nearest `toward`; none for any other, or with none.
	 * @example
	 * const tree = dance.TreeToward(escape.Position)
	 */
	public TreeToward(_toward: Vector3): Nullable<Tree | TempTree>
	/**
	 * The units a cast of it at one of them moves its caster by - to the unit for a blink cast at
	 * one, Phantom Strike, Blink Strike: those it may be cast at within its reach
	 * (`Unit.TargetsInReach`); back from it for a push of the two apart, Hurricane Pike at an enemy,
	 * as its class says. Where a cast at one sets the caster down is `MotionOn` toward its spot.
	 * None for one cast at a point or at nothing, or only moving the caster along its facing.
	 * @example
	 * const by = strike.MovesOnto(hero)?.[0]
	 */
	public MovesOnto(caster: Unit): Nullable<readonly Unit[]>
	/**
	 * The motion a cast from `from` landing at `landsAt` gives `target` facing the way `way` then -
	 * a direction in the plane, of length 1: for one moving it along its facing
	 * (`MovesAlongFacing`), as `MotionOn` with the target turned that way first. None for any other.
	 * @example
	 * const push = staff.MotionAlong(hero, hero.Position, new Vector3(1, 0, 0), landsAt)
	 */
	public MotionAlong(_target: Unit, _from: Vector3, _way: Vector3, _landsAt: number): Nullable<Motion>
	/**
	 * How a cast at `target` given now plays out (`CastTimeline`), into `out`. The walk goes over
	 * the grid to the nearest point in cast range of where a unit will be, so one carried off by a
	 * push, leap or lift is met where it is left. A unit is aimed at where it will be as the effect
	 * lands; at a point, one in a teleport is caught at its start or waited for at its end
	 * (`WaitTime`). A cast at nothing or the caster waits for no cursor glide (`DispatchTime`); at
	 * a point given a unit, for the glide to the ground under it. No owner: `Reachable` is false.
	 * @example
	 * const timeline = ability.GetCastTimeline(enemy)
	 * const landsAt = GameState.RawGameTime + timeline.HitTime
	 */
	public GetCastTimeline(target: Unit | Vector3, options?: ICastTimelineOptions, out?: CastTimeline): CastTimeline
	/**
	 * Game time an effect set off that `particle`, seen now, shows on its way, `travel` seconds in
	 * all: as its cast went off (`WentOffAt`) while that one may still be on its way, its caster in
	 * sight ever since, now otherwise - out of sight he may have cast it again. A particle sent again
	 * after a lost packet comes ticks late, the cooldown does not.
	 */
	public SetOffAt(travel: number, _particle: NetworkedParticle): number
	/**
	 * Whether the ability can be cast at the game time `time`: levelled and usable, off cooldown
	 * and with a charge by then, enough mana by the owner's regeneration (enough health now for
	 * an owner that pays mana costs in it), and no stun, hex, silence or root known to last past
	 * it that the ability does not ignore.
	 */
	public CanBeCastedAt(time: number): boolean
	/**
	 * The soonest game time a cast of it by its owner could land on `target` from now: what it
	 * comes out of (`ComesOutOf`), its owner, seen and the ability castable now (`CanBeCastedAt`), the owner walking into range (for one
	 * cast at nothing, into the radius its effect takes round it: `WalkInto`), turning to the
	 * target, its cast point, activation and flight (`GetCastTimeline`), the effect taking the
	 * target then (`CanHitAt`); `Infinity` when it could not. What a guard weighs ahead of a cast it
	 * cannot see coming - no cast point, no sign before it lands.
	 * @example
	 * if (hex.SoonestLandingOn(hero) <= hero.ResponseTime(bkb)) {
	 * 	// once the hex is cast, the bar would be up too late
	 * }
	 */
	public SoonestLandingOn(target: Unit): number
	/**
	 * The unit its effect comes out of, cast now against `target`: its owner by default; the unit
	 * Lifestealer is in for Consume, an illusion of Haunt for Reality; `undefined` for none. The
	 * casts nothing shows ahead are weighed from there (`SoonestLandingOn`, `WalkInto`).
	 */
	public ComesOutOf(_target: Unit): Nullable<Unit>
	/**
	 * Seconds its owner walks at the least, straight, before a cast of it at nothing could take
	 * `target`: into the radius its effect takes round the caster, to the target's edge (`ReachOf`).
	 * None with the target in it already, for one that takes no radius, and for one cast at a unit
	 * or a point - its timeline counts that walk (`GetCastTimeline`).
	 * @example
	 * const inReach = slam.WalkInto(hero) === 0
	 */
	public WalkInto(target: Unit): number
	/**
	 * Whether the ability may be aimed at `unit` now: alive and spawned (`Unit.IsSpawned`), on a
	 * team it targets (`MayAimAt`), of a type it targets and no flag excludes, and not spell immune
	 * where it does not pierce that. A cast at a unit also refuses one its caster cannot aim at
	 * (`Unit.UntargetableBy`: Dark Willow in her Shadow Realm), or one invulnerable unless its flags
	 * allow it. A custom type lets heroes and creeps other than the
	 * caster by. Whether the effect affects the unit as it lands is `CanHitAt`.
	 */
	public CanTarget(unit: Unit): boolean
	/**
	 * Whether the effect landing at the game time `time` affects `target`: alive, not
	 * invulnerable or immune by then, not an ancient creep for one that does not affect them
	 * (`DOTA_UNIT_TARGET_FLAG_NOT_ANCIENTS`), and not behind a spell block it would trigger.
	 */
	public CanHitAt(target: Unit, time: number): boolean
	/**
	 * Whether the effect landing at the game time `time` gets to `target` at all: one it may go at
	 * then (`TargetsAt`) not behind a spell block it would trigger. An immunity to debuffs does not
	 * keep it off: it lands and deals its damage, only its states do not (`StatesOnAt`).
	 * @param pastBlock Leaves the spell block out: the effect is past it, or goes at another unit.
	 */
	public ReachesAt(target: Unit, time: number, pastBlock?: boolean): boolean
	/**
	 * Whether the effect landing at the game time `time` gets to `target` in a debuff immunity,
	 * though its debuff does not take (`ReachesAt`: a spell immunity and a spell block still keep
	 * it off), the target not invulnerable then. In the fog only an effect that would take on it
	 * once the immunity is over counts: one that needs the target seen stays out of it. The hit
	 * check of a prediction with `IPredictOptions.ThroughDebuffImmunity`.
	 */
	public ReachesThroughDebuffImmunityAt(target: Unit, time: number): boolean
	/**
	 * How far past its cast range a unit cast at may get while the cast point runs before the cast
	 * breaks off, the caster then walking after it: `AbilityCastRangeBuffer` in the data, 250 for
	 * most (Assassinate 600, Nether Strike 500).
	 */
	public get CastRangeBuffer(): number
	/**
	 * The farthest `target`'s middle may get from the caster's while a cast at it is in its cast
	 * point: cast range to its edge and `CastRangeBuffer` past it. Farther, the cast breaks off.
	 */
	public BreakRangeOf(target: IPredictionTarget): number
	/**
	 * The farthest `target`'s middle may get from the caster's while a tether of the ability holds
	 * it (`ThreatTether`); farther, the tether breaks. `BreakRangeOf` by default.
	 */
	public TetherRangeOf(target: IPredictionTarget): number
	/**
	 * Whether the effect goes through invulnerability, so that a unit in a cyclone still takes it:
	 * one an invulnerability does not keep off (`KeptOffBy`), or one whose target flags in the data
	 * take such a unit (`DOTA_UNIT_TARGET_FLAG_INVULNERABLE`).
	 */
	public get HitsInvulnerable(): boolean
	/**
	 * Whether its target team lets it be aimed at `target`: an enemy of its caster for one at
	 * enemies, an ally for one at allies, the caster too unless the game refuses it
	 * (`MayAimAtCaster`) or where its target types name it (`DOTA_UNIT_TARGET_SELF`), any other unit
	 * for a custom team, and an enemy where the data names no team. True with no owner.
	 */
	public MayAimAt(target: IPredictionTarget): boolean
	/**
	 * Whether the effect at the game time `time` may go at `target`, a spell block or not: alive,
	 * not invulnerable then unless it goes through that (`HitsInvulnerable`), nor out of the game
	 * where that keeps it off (`KeptOffBy`), not spell immune for one that does not pierce it, not
	 * an ancient creep for one that passes them.
	 */
	public TargetsAt(target: Unit, time: number): boolean
	/**
	 * The unit states the effect landing at the game time `time` puts on `target`: its
	 * `HitUnitState`, none on a unit immune to its debuffs then that it does not pierce - the stun
	 * of Earth Spike on a hero under Black King Bar.
	 */
	public StatesOnAt(target: Unit, time: number): bigint
	/** The prediction's timeline: `GetCastTimeline` at `target` into `out`. */
	public Timeline(target: IPredictionTarget | Vector3, out: CastTimeline, options?: ICastTimelineOptions): CastTimeline
	/**
	 * Seconds the effect needs from `from` to `to`, rounded up to a tick: the projectile's flight, or
	 * a wave's out of its caster (`SpreadsFromCaster`) to the edge of a unit of hull `hull` there,
	 * less what it sets out with (`WaveLead`). Zero without a speed.
	 */
	public GetTravelTime(from: Vector3, to: Vector3, hull?: number): number
	/** Where the effect really lands for the placement in `output`; the target's predicted position by default. */
	public GetHitPosition(output: PredictionOutput): Vector3
	/** Whether a projectile with modeled round collision ignores unit centers behind its launch point. */
	public get ProjectileForwardOnly(): boolean
	/**
	 * The shape the placement in `output` covers over time, from the profile: a line as a
	 * capsule with a running front, whole at once with nothing to travel (`Travels`), a cone as a
	 * trapezoid that widens as its front runs, a circle and an area as discs, a vector cast as a
	 * rectangle from the cast point along its direction. A cone with no speed of its own appears
	 * whole. The front of a channel that streams (`ChannelStreams`) does not pass a unit it hits:
	 * more come after it.
	 */
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	/** Changes the prediction's input before the core runs; nothing by default. */
	public ModifyInput(_input: PredictionInput): void
	/** Changes the prediction's output after the core ran; nothing by default. */
	public ModifyOutput(_output: PredictionOutput): void
	/**
	 * Predicts one cast. The mode follows the ability's profile of this moment: a unit target
	 * gets its timeline and hit check, a point cast with a shape gets the shape placed on where
	 * the target will be, an area around the caster asks who will be inside. Without a target
	 * the best placement over every unit in reach is found.
	 * @example
	 * const output = hook.Predict(enemy)
	 * if (output.HitChance >= EHitChance.High) {
	 * 	hook.UseAbility(output.CastPosition)
	 * }
	 */
	public Predict(target?: Unit | Vector3, options?: IPredictOptions, out?: PredictionOutput): PredictionOutput
	/**
	 * Predicts a cast at `position`, a point the caller picks rather than the prediction, against
	 * `target`: the shape a cast there covers as it lands, what stands in its way and how likely
	 * `target` is inside. `CastPosition` is `position` unless the ability moves it
	 * (`ModifyOutput`). `HitChance` is `EHitChance.Impossible` with no owner, and for an ability
	 * that places its cast its own way (`PredictionStrategy`).
	 * @example
	 * const cursor = InputManager.CursorOnWorld,
	 * 	output = sunStrike.PredictAt(enemy, cursor)
	 * if (output.HitChance >= EHitChance.Medium) {
	 * 	sunStrike.UseAbility(cursor)
	 * }
	 */
	public PredictAt(target: Unit, position: Vector3, options?: IPredictOptions, out?: PredictionOutput): PredictionOutput
	/**
	 * Predicts and casts when the ability can be cast now and the prediction is good enough:
	 * `HitChance` at least `MinHitChance`, the shape covering at least `MinTargets` units, a cast
	 * at a unit only at one it may aim at (`CanTarget`), a shapeless one such as Acorn Shot at the
	 * unit when it may. Returns the prediction when the order went out, `undefined` when not.
	 * Called again before the cast point, it sends no new order: it predicts afresh and takes the
	 * cast back once the target has left what the cast covers, so a caller may call it every tick.
	 * @example
	 * if (hook.CastPredicted(enemy, { MinHitChance: EHitChance.High }) !== undefined) {
	 * 	return
	 * }
	 */
	public CastPredicted(target?: Unit | Vector3, options?: IPredictOptions): Nullable<PredictionOutput>
	/**
	 * Whether `placed`, its own prediction at `target`, still catches the target with the effect
	 * landing at game time `hitAt`: it can hit it then, covers its predicted spot (as the effect
	 * activates, for one that homes on what it took: `HomingTime`), and stops at nothing before it.
	 * A cast for a group (`EPredictionGoal.MostTargets`) may catch any `MinTargets` of its
	 * `Candidates`, or stop at one of them, instead. False tells a cast in its cast point to take
	 * back, as `CastPredicted` does. `out` takes a fresh prediction.
	 * @example
	 * if (hook.IsInAbilityPhase && !hook.StillCatches(enemy, placed, hitAt)) {
	 * 	owner.OrderStop()
	 * }
	 */
	public StillCatches(target: Unit, placed: PredictionOutput, hitAt: number, options?: IPredictOptions, out?: PredictionOutput): boolean
	/**
	 * The ability's damage at `target` before any amplification or reduction; a damage that grows
	 * or shrinks with the target's health reads it as `context` has it as the blow lands
	 * (`HealthOf`), one that is rolled the roll it asks for (`IDamageContext.Strength`).
	 */
	public GetRawDamage(_target: Unit, _context?: IDamageContext): number
	/**
	 * Health `target` has as a blow of it lands: `context`'s `IDamageContext.RemainingHealth`, with
	 * the blows of a kill before it taken off, else its health as it stands.
	 */
	public HealthOf(target: Unit, context?: IDamageContext): number
	/**
	 * Damage the ability deals to `target` after its armor, resistances, amplification and
	 * blocks. Inside a sequence, `context` says what of the shields and barriers the blows before
	 * left (`IDamageContext.Shields`), or that they are spent. What lands at once: the damage over
	 * time a cast of it lays comes on top of it (`DamageUntil`).
	 */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/**
	 * Damage `raw` deals `target` as one blow of the ability (one hit, one tick of its damage over
	 * time) after armor, resistances, amplification and blocks, as `GetDamage` takes them. Read for
	 * `context`'s `Time` and `RemainingHealth`: what has worn off by then counts no more, and a
	 * magic resistance that changes with health counts at that health (Berserker's Blood). What is
	 * left is rounded up, but a pooled shield (`ShieldLedger.Pooled`) comes off the blow's whole
	 * part.
	 * @param type The type it lands as; the ability's own by default.
	 * @param breaks Whether the blow breaks the unit first (`IModifierParams.Breaks`).
	 */
	public DamageOf(raw: number, target: Unit, context?: IDamageContext, type?: DAMAGE_TYPES, breaks?: boolean): number
	/**
	 * Fills `out` with the ticks of the damage over time a cast of it lays on an enemy at `level`;
	 * whether it lays any. None for most.
	 * @param target The unit they land on, for a rule that tells units apart - a hero bleeding a
	 * share of its health, a creep a set amount; left out where no unit is in question.
	 */
	public DamageOverTime(_out: DamageTicks, _level: number, _target?: Unit): boolean
	/**
	 * Damage the modifiers `target` wears at game time `landsAt` (now by default) send back at its
	 * owner off a blow of it (`Modifier.DamageReturnedTo`), as Blade Mail and Dispersion do.
	 * Reckoned on the blow before the target's reductions, with its owner's spell amplification;
	 * the ticks of damage over time that follow are not counted. 0 with no owner.
	 * @example
	 * const safe = dagon.ReturnedFrom(enemy) < hero.HP
	 */
	public ReturnedFrom(target: Unit, landsAt?: number): number
	/**
	 * Damage casting it deals its owner as the cast begins, through the owner's resistances: Nether
	 * Ward's for the mana it spends (`Modifier.SpentManaDamage`) - one that kills the owner loses
	 * the cast; none for an item, which the ward lets be.
	 * @example
	 * const safe = finger.SpentManaDamage() < hero.HP
	 */
	public SpentManaDamage(): number
	/**
	 * Whether a cast of it at an enemy sets off its owner's Empower Spell, Khanda's or
	 * Phylactery's (`Modifier.SpellBonusAt`): a spell, not an item, that a Linken's Sphere would
	 * take (`TriggersSpellBlock`).
	 */
	public get EmpowersSpell(): boolean
	/**
	 * Magical damage its owner's Empower Spell adds to a cast of it landing on `target` at game
	 * time `landsAt`, now by default (`EmpowersSpell`), through the target's resistances; with
	 * `shields`, through what they have left, taken off them. 0 while the item's cooldown runs
	 * then, and for a cast at an ally or one that sets nothing off.
	 * @example
	 * const kills = finger.GetDamage(enemy) + finger.EmpowerOf(enemy) >= enemy.HP
	 */
	public EmpowerOf(target: Unit, landsAt?: number, shields?: ShieldLedger): number
	/**
	 * Whether the target's Lotus Orb (`Unit.LotusAt`) sends a cast of it at `target`, landing at
	 * game time `landsAt` (now by default), back at its owner: a cast at an enemy that a spell
	 * block meets (`TriggersSpellBlock`). Whether the spell still takes the target is `CanHitAt`.
	 * @example
	 * const waits = hex.ReflectedAt(enemy, GameState.RawGameTime + hex.CastPoint)
	 */
	public ReflectedAt(target: Unit, landsAt?: number): boolean
	/**
	 * Damage a cast of it at `target`, landing at game time `landsAt` (now by default), deals its
	 * owner when the target's Lotus Orb sends it back (`ReflectedAt`): its raw damage at the owner
	 * (`GetRawDamage`) through the owner's resistances. 0 when it is not sent back.
	 * @example
	 * const safe = finger.ReflectedFrom(enemy) < hero.HP
	 */
	public ReflectedFrom(target: Unit, landsAt?: number): number
	/**
	 * Damage a cast of it landing on `target` at game time `landsAt` (now by default) deals it
	 * within `seconds` after: its blow (`GetDamage`), the ticks of its damage over time due by then
	 * (`DamageOverTime`) and those its hits add. At the lowest roll `strength`, the default, only
	 * ticks the target surely takes count (`DamageTicks.KeptUntil`). All of it goes through
	 * `shields` in turn, the target's as they stand when left out. The blow reads the target's
	 * health as `health`; `from` is the point a cast at a point lands from.
	 * @param hits Takes the blow and each tick counted (`DamageHits.From`), in no set order.
	 * @param hop The hop of an effect that jumps (`JumpCount`) that lands; 0 for the unit it is cast at.
	 * @example
	 * if (frostbite.DamageUntil(enemy, 2) >= enemy.HP) {
	 * 	hero.CastTarget(frostbite, enemy)
	 * }
	 */
	public DamageUntil(target: Unit, seconds: number, landsAt?: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, health?: number, from?: Vector3, hits?: DamageHits, hop?: number): number
	/**
	 * Damage the ticks of a cast of it that landed on `target` at game time `landsAt` deal after game
	 * time `from` and by game time `until`, its blow in already: those of its damage over time
	 * (`DamageOverTime`) at the roll `strength`, through `shields` when given, each into `hits`.
	 */
	public TicksUntil(target: Unit, landsAt: number, from: number, until: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, hits?: DamageHits): number
	/**
	 * Game time the next tick of the damage over time (`DamageOverTime`) of a cast of it that landed
	 * on `target` at game time `landsAt` may land after game time `from`; `Infinity` for none.
	 */
	public NextTickAt(target: Unit, landsAt: number, from: number): number
	/**
	 * Game time the last tick is due of those `DamageUntil` counts at roll `strength` (the lowest
	 * by default) for a cast of it landing on `target` at game time `landsAt`, now by default; the
	 * tick that finishes the target when one does. `landsAt` for a cast that lays no ticks.
	 */
	public DamageEndsAt(target: Unit, landsAt?: number, strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * Damage its field (`LingersFor`) standing since game time `since` deals `target`, which stands
	 * in it, from now until game time `until`: the ticks of its damage over time (`DamageOverTime`)
	 * due by then, laid as the field reaches it (`ReachesAfter`) - no blow of a cast, nor what a
	 * debuff the field lays deals beside (`BesideOverTime`), which that debuff counts. At the lowest
	 * roll `strength`, the default, only the ticks due while the target cannot walk out count
	 * (`Unit.ImmobileUntil`); at the others it stays in the field. 0 for an ability that lays none.
	 * @param shields The target's shields each tick goes through; as they stand when left out.
	 * @param type Only ticks of this damage type, when given.
	 * @param hits Takes each tick counted (`DamageHits.From`).
	 * @param from Game time the target is in the field from, now by default: only ticks after it
	 * count, on their own time from then when the field's do (`DamageTicks.FromEntry`).
	 * @example
	 * // what Scorched Earth cast 3 s ago burns off the creep beside Doom in the next 2 s
	 * const burnt = scorched.FieldDamageUntil(creep, now - 3, now + 2, ATTACK_DAMAGE_STRENGTH.DAMAGE_MAX)
	 */
	public FieldDamageUntil(target: Unit, since: number, until: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, type?: DAMAGE_TYPES, hits?: DamageHits, from?: number): number
	/**
	 * Game time the last tick of its field standing since game time `since` is due at `target` in
	 * it, of those `FieldDamageUntil` counts at the roll `strength` (the lowest by default) - the
	 * tick that finishes the target when one does; `-Infinity` for none.
	 */
	public FieldDamageEndsAt(target: Unit, since: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger): number
	/**
	 * Game time the next tick of its field standing since game time `since` may land on `target` in
	 * it after game time `from`, now by default, at the earliest it may (`DamageTicks.NextAt`);
	 * `Infinity` for none, or for an ability that lays no field.
	 * @example
	 * if (scorched.NextFieldTickAt(hero, cast) > GameState.RawGameTime + toggle) {
	 * 	// no tick of the fire lands while Armlet turns
	 * }
	 */
	public NextFieldTickAt(target: Unit, since: number, from?: number): number
	/**
	 * Seconds the ticks of its field standing since game time `since` run off their rule, as one
	 * seen landing at game time `at` tells (`DamageTicks.LagAt`); 0 for an ability that lays no field.
	 */
	public FieldLagAt(since: number, at: number): number
	/**
	 * Damage every tick of its damage over time adds at `target` beside its own, before what the
	 * target takes of it: none by default - Sticky Napalm's stacks on the target for Batrider's, an
	 * arrow's share of the attack for Clinkz's Burning Barrage.
	 */
	public TickBonus(_target: Unit, _strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * Chance, from 0 to 1, that tick number `tick` (0 for the first) of its damage over time
	 * strikes `target` where it stands, for ticks that land at random (`DamageTicks.Random`): 1 by
	 * default. Freezing Field's explosions fall at random round the caster.
	 */
	public TickChance(_target: Unit, _tick: number): number
	/**
	 * Seconds after a cast of it lands that its damage over time reaches `target`: at once by
	 * default - Icarus Dive's arc gets to a unit on its way.
	 */
	public ReachesAfter(_target: Unit): number
	/**
	 * Fills `out` with the second rule of the ticks a cast of it lays at `level`, beside the first
	 * (`DamageTicks.Beside`): none by default - Firestorm's burn beside its waves.
	 */
	public BesideOverTime(_out: DamageTicks, _level: number): boolean
	/**
	 * Has its owner cast it the way its behaviour asks (`Unit.UseSmartAbility`): at nothing, at the
	 * point of `target`, or at `target` itself. With `checkAutoCast` or `checkToggled`, an autocast
	 * or toggle that is off is switched on instead. The order given; `undefined` with no owner or
	 * for an ability cast none of these ways.
	 */
	public UseAbility(target?: Vector3 | Entity, checkAutoCast?: boolean, checkToggled?: boolean, queue?: boolean, showEffects?: boolean): Nullable<ExecuteOrder>
	/** Orders its owner to learn a level of it. The order; `undefined` with no owner. */
	public UpgradeAbility(): ExecuteOrder | undefined
	/** Orders its owner to ping it. The order; `undefined` with no owner. */
	public PingAbility(): ExecuteOrder | undefined
	/**
	 * The special value `specialName` of its data at `level`, its own by default, with what its
	 * owner holds that the data ties to it: talents, Aghanim's Shard and Scepter unless
	 * `checkShard` or `checkScepter` is off, and a facet's bonus while `optional.useFacet` is on,
	 * as it is unless the spell is stolen; the Dark Carnival's affixes too. 0 at level 0 and for a
	 * name the data lacks; with no owner, the data's bare value.
	 */
	public GetSpecialValue(specialName: string, level?: number, optional?: ISpecialValueOptions, checkShard?: boolean, checkScepter?: boolean): number
	/**
	 * Whether its owner can pay `ManaCost` now with `bonusMana` more mana; an owner that pays mana
	 * costs in health pays from its health, `bonusMana` aside. True with no owner.
	 */
	public IsManaEnough(bonusMana?: number): boolean
	/** Whether `AbilityBehaviorMask`, the behaviour as its class reckons it, has `flag`. */
	public HasBehavior(flag: DOTA_ABILITY_BEHAVIOR): boolean
	/** Whether its special values raise the pools in `flag` (`BonusStatsMask`). */
	public HasBonusStats(flag: EDOTASpecialBonusStats): boolean
	/** Whether `TargetFlagsMask`, the flags as its class reckons them, has `flag`. */
	public HasTargetFlags(flag: DOTA_UNIT_TARGET_FLAGS): boolean
	/** Whether `TargetTeamMask`, the teams as its class reckons them, has `flag`. */
	public HasTargetTeam(flag: DOTA_UNIT_TARGET_TEAM): boolean
	/** Whether `TargetTypeMask`, the unit types as its class reckons them, has `flag`. */
	public HasTargetType(flag: DOTA_UNIT_TARGET_TYPE): boolean
	/**
	 * Whether `target` is within its reach of the owner now, by distance alone: `SkillshotRange`
	 * and the owner's hull for a cast at a unit or a point, else `CastRange`, or `AOERadius`
	 * without one; a unit's hull counts too. False with no owner.
	 */
	public CanHit(target: Unit | Vector3): boolean
	/**
	 * Whether it can be cast now as far as the ability goes: usable (`CanBeUsable`), ready
	 * (`IsReady`) and its owner's casts not refused (`Unit.IsCastRefused`); a cast as an attack
	 * also needs its owner able to attack. Stuns, silences and
	 * the like are not checked (`CanBeCastedAt` checks them). `bonusMana` cannot make it true:
	 * with too little mana `IsReady` already answers false.
	 */
	public CanBeCasted(bonusMana?: number): boolean
	/**
	 * Whether `order` casts it as a double tap of its key, at the point the game picks with no
	 * cursor: Blink Dagger toward the fountain, a Nether Ward in front of Pugna. The humanizer
	 * sends such an order with no cursor glide. False for most.
	 */
	public IsDoubleTap(_order: ExecuteOrder): boolean
	/**
	 * The point a double tap of it is cast at, with no cursor - Blink Dagger's toward the team's
	 * fountain (`item_blink.DoubleTapPoint`); none for most.
	 * @example
	 * const home = blink.DoubleTapPoint
	 */
	public get DoubleTapPoint(): Nullable<Vector3>
	/**
	 * Whether a cast of it at `point` goes as its double tap (`DoubleTapPoint`): the order needs no
	 * cursor, the humanizer sends it at once. Never for most.
	 */
	public IsDoubleTapAt(_point: Vector3): boolean
	/**
	 * Whether its caster pays for the way it takes him, each step of it: Ball Lightning, which goes as
	 * far as his mana does. An escape by it goes no farther than it has to (`Unit.BlinkEscape`).
	 * False for most.
	 */
	public get PaysForWay(): boolean
	/**
	 * Where a cast of it along a vector starts, sent from `from`, for its effect to take a unit
	 * standing at `at`, the vector's end, as soon as it is forecast to (`FlightTo`): Aether Remnant
	 * stands short of the unit and gazes at it. `undefined` for one cast at the point itself.
	 * @example
	 * const start = remnant.VectorStart(hero.Position, enemy.Position)
	 * if (start !== undefined) {
	 * 	hero.CastVectorTargetPosition(remnant, start, enemy.Position)
	 * }
	 */
	public VectorStart(_from: Vector3, _at: Vector3): Nullable<Vector3>
	/**
	 * Whether the server takes a cast of it at `position`: a Proximity Mine goes nowhere near
	 * another of its side's, nor off walkable ground (`techies_land_mines.CanPlaceAt`). The
	 * humanizer moves a script's cast off its point (`ExecuteOrder.CastSpreadMin`) only where this
	 * still holds. Anywhere for most.
	 * @example
	 * if (ability.CanPlaceAt(point)) {
	 * 	caster.CastPosition(ability, point)
	 * }
	 */
	public CanPlaceAt(_position: Vector3): boolean
	/**
	 * Whether a script's cast of it at a point lands on that very point: the humanizer does not move
	 * it off (`ExecuteOrder.CastSpreadMin`) - the point itself decides what the cast takes, a few
	 * units off it another outcome (`skywrath_mage_mystic_flare`). False for most.
	 * @example
	 * const exact = flare.KeepsCastPoint
	 */
	public get KeepsCastPoint(): boolean
	/**
	 * Whether the effect it lays on its target makes the target take more of the damage `ability`
	 * deals, while it lasts: cast first, the other lands harder - Ethereal Blade, Decrepify or
	 * Ancient Seal the magical damage, Veil of Discord or Track any. None for most.
	 * @example
	 * if (veil.Amplifies(meteor)) {
	 * 	veil.UseAbility(target.Position)
	 * }
	 */
	public Amplifies(_ability: Ability): boolean
	/**
	 * The factor its cast, landed on `target` before it, multiplies the damage of `ability` at
	 * `target` by (`Amplifies`): Ethereal Blade's or Decrepify's cut of magic resistance, Ancient
	 * Seal's, Veil of Discord's spell damage taken, Track's damage taken - beyond what is on `target`
	 * now; 1 for one that amplifies nothing.
	 * @example
	 * const together =
	 * 	ethereal.GetDamage(enemy) + dagon.GetDamage(enemy) * ethereal.AmplificationOf(dagon, enemy)
	 */
	public AmplificationOf(_ability: Ability, _target: Unit): number
	/**
	 * What its cast takes from its own caster while what it lays on it lasts (`MaxDuration`):
	 * Mask of Madness's Berserk silences its bearer - its spells, not its items. None for most.
	 * @example
	 * if ((mask.SelfLost & EUnitCapability.Cast) !== 0) {
	 * 	// cast the spells first
	 * }
	 */
	public get SelfLost(): EUnitCapability
	/**
	 * Whether a hit of it turns its target ethereal while it lasts, out of reach of attacks: the
	 * states it lays on what it hits (`HitUnitState`) make it immune to attacks, as Decrepify's
	 * do, or its class says so, as Ethereal Blade's does. A form its caster takes, such as Ghost
	 * Scepter's or Phase Shift's, does not count. False for most.
	 * @example
	 * const spoilsDuel =
	 * 	enemy.IsUnitStateFlagSet(modifierstate.MODIFIER_STATE_TAUNTED) && item.MakesEthereal
	 */
	public get MakesEthereal(): boolean
	/**
	 * Whether the effect it lays makes its target take more of some damage (`Amplifies`): an
	 * Ethereal Blade, a Veil of Discord - what goes ahead of the nukes it serves. None for most.
	 * @example
	 * const first = hero.Items.filter(item => item.IsAmplifier)
	 */
	public get IsAmplifier(): boolean
	/**
	 * Whether the effect it lays on a unit gathers the damage the unit takes while it lasts, to
	 * deal a share of it back as it ends - Orchid Malevolence's Soul Burn, Bloodthorn's Soul Rend:
	 * the unit taken out of reach meanwhile, into a cyclone or a tornado, takes none to gather.
	 * None for most.
	 * @example
	 * if (bloodthorn.GathersDamage) {
	 * 	// lift the target only once the silence ends
	 * }
	 */
	public get GathersDamage(): boolean
	/**
	 * Whether its cast strips the target's buffs as it lands, such as a Ghost Scepter's or a
	 * Glimmer Cape's, as Nullifier's dispel does. False for most.
	 * @example
	 * if (nullifier.DispelsTarget) {
	 * 	// cast it as soon as it lands, whatever holds the target
	 * }
	 */
	public get DispelsTarget(): boolean
	/**
	 * Whether the buff it lays on its caster serves a fight the caster starts, cast as it begins:
	 * a debuff immunity, attack speed, a static shield, an invisibility to walk in under, damage
	 * turned back - not a heal, a restore or a save. None for most.
	 * @example
	 * const opening = hero.Items.filter(item => item.IsCombatBuff)
	 */
	public get IsCombatBuff(): boolean
	/**
	 * Whether the buff it lays on its caster heals it by the damage its attacks deal while it
	 * lasts, as Satanic's Unholy Rage does: worth casting once the caster has health to win back
	 * and a target within its attack. False for most.
	 * @example
	 * if (satanic.IsLifestealBuff && hero.HPPercent < 50) {
	 * 	// cast it once the hero's attack reaches the target
	 * }
	 */
	public get IsLifestealBuff(): boolean
	/**
	 * The share of its caster's attack damage the buff it lays heals back, on top of the lifesteal
	 * the caster has already, while it lasts (`GetAppliedDuration`): Satanic's Unholy Rage. A unit
	 * that is no hero gives back less of it (`Unit.LifestealOff`). None for most.
	 * @example
	 * const back = satanic.LifestealGain * Unit.LifestealOff(target) * hero.GetAttackDamage(target)
	 */
	public get LifestealGain(): number
	/**
	 * How many attacks of its caster the buff it lays serves before it is spent, however long it
	 * could still stand: Overpower's `max_attacks`. `Infinity` for a buff only time ends.
	 * @example
	 * const wasted = overpower.BuffAttacks > 1 && target.HP <= hero.GetAttackDamage(target)
	 */
	public get BuffAttacks(): number
	/**
	 * The share of its caster's spell damage the buff it lays heals back, on top of the spell
	 * lifesteal the caster has already, while it lasts (`GetAppliedDuration`): Bloodstone's
	 * Bloodpact. None for most.
	 * @example
	 * const healed = bloodstone.SpellLifestealGain * nuke.GetRawDamage(target)
	 */
	public get SpellLifestealGain(): number
	/**
	 * Whether its cast ends the cooldowns of its caster's abilities and items, as Refresher Orb's
	 * Reset Cooldowns does: worth casting once what it ends is on cooldown. False for most.
	 * @example
	 * const again = refresher.ResetsCooldowns && ultimate.Cooldown > 0
	 */
	public get ResetsCooldowns(): boolean
	/**
	 * The attack range the buff it lays on its caster adds while it lasts - Elder Dragon Form's
	 * dragon attacks from range: how much farther the caster reaches once it is cast. None for most.
	 * @example
	 * const fightsFrom = hero.GetAttackRange(enemy, form.AttackRangeBonus)
	 */
	public get AttackRangeBonus(): number
	/**
	 * The cast range the buff it lays on its caster adds to every spell and item of the caster
	 * while it lasts - Burrow's: how much farther the caster casts once it is cast. None for most.
	 * @example
	 * const reachUnderground = impale.CastRange + burrow.CastRangeBonus
	 */
	public get CastRangeBonus(): number
	/**
	 * How many stacks the effect it lays on a unit builds up to, each cast adding one and renewing
	 * the rest, as Viscous Nasal Goo's does: a cast while the effect lasts is not wasted. 0 for
	 * most, whose effect cast again only lasts longer.
	 * @example
	 * const castAgain = goo.MaxStacks > 0 || enemy.GetBuffByName(name) === undefined
	 */
	public get MaxStacks(): number
	/**
	 * Whether the effect it lays on a unit and the one `other` lays are one: on one unit they do
	 * not stack, the later adding nothing while the other lasts. Its own kind's always; an
	 * upgraded item and the one it is built from where the class says so - Bloodthorn and Orchid
	 * Malevolence.
	 * @example
	 * if (bloodthorn.SharesEffectWith(orchid)) {
	 * 	// wait for Orchid's silence to end before Bloodthorn's
	 * }
	 */
	public SharesEffectWith(other: Ability): boolean
	/** Whether its class files it as a damage spell (`INuke`); false by default. */
	public IsNuke(): this is INuke
	/**
	 * Whether its class files it as a buff, naming the modifier it lays
	 * (`IBuff.BuffModifierName`); false by default.
	 */
	public IsBuff(): this is IBuff
	/**
	 * Whether its class files it as a shield, naming the modifier it lays
	 * (`IShield.ShieldModifierName`); false by default.
	 */
	public IsShield(): this is IShield
	/**
	 * Whether its class files it as a debuff, naming the modifier it lays
	 * (`IDebuff.DebuffModifierName`); false by default.
	 */
	public IsDebuff(): this is IDebuff
	/**
	 * Whether moving its caster where it is cast is what it is for, as for a blink, a dash or a
	 * teleport to a unit; where it sets the caster down is `MotionOn`. False for most.
	 * @example
	 * const lands = blink.IsBlink()
	 * 	? blink.MotionOn(hero, hero.Position, goal, landsAt)?.EndPosition
	 * 	: undefined
	 */
	public IsBlink(): boolean
	/**
	 * Whether the game shows, by a sign of the ability's own, that a cast of it ordered at the game
	 * time `orderedAt` took - for one whose cooldown, charges, channel and modifiers show nothing:
	 * Ethereal Jaunt, its orb gone. None for most.
	 * @example
	 * const took = !jaunt.IsCooldownReady || jaunt.TookSince(orderedAt)
	 */
	public TookSince(_orderedAt: number): boolean
	/**
	 * Whether it is cast only for the kill, when its damage (`GetDamage`) takes the unit's last
	 * health: Culling Blade. False for most.
	 * @example
	 * const goes = !blade.IsFinisher || blade.GetDamage(enemy) >= enemy.HP
	 */
	public get IsFinisher(): boolean
	/**
	 * How far ahead of the unit it is cast at, along that unit's facing, its effect lands:
	 * Firesnap Cookie hops its unit forward and bursts there. 0 for most, which land on the unit.
	 * @example
	 * const landing = hero.InFront(cookie.LandsAhead)
	 */
	public get LandsAhead(): number
	/** Whether its class says its cast costs health (`IHealthCost`); false by default. */
	public IsHealthCost(): this is IHealthCost
	/**
	 * Whether its class files it as restoring mana, saying how much a unit gets
	 * (`IManaRestore.GetManaRestore`); false by default.
	 */
	public IsManaRestore(): this is IManaRestore<Unit>
	/**
	 * Whether its class files it as restoring health, saying how much a unit gets
	 * (`IHealthRestore.GetHealthRestore`); false by default.
	 */
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/** Whether its heal lands on its caster as well, whichever ally it is cast at: Shadow Wave. */
	public get RestoresCaster(): boolean
	/**
	 * The health one cast at `target` gives back in all as the units stand now, no unit's counted
	 * past what it lacks: `target`'s, its caster's where the heal lands on him too
	 * (`RestoresCaster`), and of a heal round its caster what the allied heroes within its
	 * `AOERadius` get. 0 for an ability that heals no one.
	 * @example
	 * const gives = wave.HealthRestoredBy(ally)
	 */
	public HealthRestoredBy(target: Unit): number
	/**
	 * Whether the health it restores is a heal, cut and amplified on the unit it goes to
	 * (`Unit.HealAmplification`); not one that sets the health or gives strength: Sunder, Time Lapse.
	 */
	public get HealIsAmplified(): boolean
	/**
	 * The health one use gives `target` as its modifiers stand: `IHealthRestore.GetHealthRestore`
	 * at the target's `HealAmplification`, half of it under Eye of Skadi's cold, and its owner's
	 * `HealingGiven`; 0 for an ability that restores none.
	 * @example
	 * const saves = hero.HP + mekansm.HealthGiven(hero) > damage
	 */
	public HealthGiven(target: Unit): number
	/**
	 * `baseManaCost` as its owner pays it: for an owner that pays mana costs in health, times what
	 * its modifier multiplies them by (`Unit.ManaCostToHPFactor`) and cut by its magic resistance;
	 * unchanged otherwise and with no owner.
	 */
	public GetHealthCost(baseManaCost: number): number
	/**
	 * `baseManaCost` after its owner's mana cost reductions: the largest flat one, then the
	 * largest percentage and the stacking ones; a stolen spell takes Spell Steal's cut too.
	 * Unchanged with no owner.
	 */
	public GetManaCostModifier(baseManaCost: number): number
}
