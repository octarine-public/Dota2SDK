// AUTO-GENERATED - do not edit.
/**
 * What a modifier gives of one property it declares: the value, and whether it is switched off
 * now (a passive under Break), which leaves it out of the unit's values unless a read ignores
 * flags.
 */
type ModifierHandlerValue = (modifierParams?: IModifierParams) => [number, boolean]
/** A modifier's handlers, by the property each gives a value of. */
type ModifierMapFieldHandler = Map<EModifierfunction, ModifierHandlerValue>
/** A chance proc an attack may carry, as `Modifier.SwingProc` writes it: a crit, a bash. */
interface ISwingProc {
	/** Its chance on the attack, 0 to 1; one of 1 is sure and counts at every roll. */
	Chance: number
	/** What its crit multiplies the attack's damage by; 1 for a proc that is no crit. */
	Multiplier: number
	/** Damage it adds on the target, through the target's resistances. */
	Damage: number
}
/**
 * A buff or debuff on a unit as the game sends it, and the base of every modifier class: one whose
 * name has a class of its own arrives as that class, any other as a plain `Modifier`. A unit's are
 * its `Unit.Buffs`; `ModifierCreated`, `ModifierChanged` and `ModifierRemoved` fire as one comes
 * on, changes and comes off.
 */
declare class Modifier {
	/** The game's latest entry for the modifier, replaced by each one it sends (`Update`). */
	public kv: IModifier
	/**
	 * The modifiers on the map that heal the units around their parents (`HealOf`), kept as they
	 * come and go: Nature's Attendants.
	 */
	public static readonly HealersAround: Modifier[]
	/**
	 * The modifiers on the map whose parents keep damaging the units around them (`DamageAround`),
	 * kept as they come and go: a Death Ward, each Serpent Ward, March of the Machines.
	 */
	public static readonly DamagersAround: Modifier[]
	/**
	 * The modifiers on the map whose blows round their parents reach the parents' own allies
	 * (`StrikesAllies`), kept as they come and go: Disseminate on a foe of Shadow Demon's.
	 */
	public static readonly AllyMarks: Modifier[]
	/**
	 * The modifiers on the map that tell projectiles their parents throw with no swing
	 * (`ThrownAttack`), kept as they come and go: Moon Glaives, Specialist's Array.
	 */
	public static readonly Throwers: Modifier[]
	/** Name of the buff an eaten Aghanim's Shard leaves on its hero. */
	public static readonly ShardModifierName = "modifier_item_aghanims_shard"
	/** Names of the modifiers that keep their bearer from being healed (`Unit.CanBeHealed`). */
	public static readonly DebuffHeal: string[]
	/**
	 * Names of the modifiers whose bearer counts as true-sighted by its enemies while one is on
	 * (`Unit.IsTrueSightedForEnemies`).
	 */
	public static readonly DebuffTrueSight: Set<string>
	/**
	 * Names of the modifiers whose bearer counts as seen by its enemies while one is on
	 * (`Unit.HasModifierVisibleForEnemies`): Track, Charge of Darkness's vision, Pack Hunter's mark.
	 */
	public static readonly DebuffVisibleForEnemies: Set<string>
	/** Whether one of `buffs` is in `DebuffTrueSight`, as `Unit.IsTrueSightedForEnemies` asks. */
	public static HasTrueSightBuff(buffs: Modifier[]): boolean
	/**
	 * Whether one of `buffs` is in `DebuffVisibleForEnemies`, as
	 * `Unit.HasModifierVisibleForEnemies` asks.
	 */
	public static HasVisibleForEnemies(buffs: Modifier[]): boolean
	/**
	 * Whether one of `buffs` gives Aghanim's Scepter: its name starts with
	 * `modifier_item_ultimate_scepter` or `modifier_wisp_tether_scepter`, or its class declares
	 * `MODIFIER_PROPERTY_IS_SCEPTER`, as a Tome of Aghanim's does. `Unit.HasScepter` counts it.
	 */
	public static HasScepterBuff(buffs: Modifier[]): boolean
	/**
	 * Whether one of `buffs` gives Aghanim's Shard: `modifier_item_aghanims_shard`, or a modifier
	 * whose class declares `MODIFIER_PROPERTY_IS_SHARD`, as the Dark Carnival's Scroll of Aghanim's
	 * does. `Unit.HasShard` follows it.
	 */
	public static HasShardBuff(buffs: Modifier[]): boolean
	/** Whether none of `unit`'s modifiers keeps it from being healed (`DebuffHeal`). */
	public static CanBeHealed(unit: Unit): boolean
	/** Whether none of `buffs` keeps their bearer from being healed (`DebuffHeal`). */
	public static CanBeHealed(buffs: Modifier[]): boolean
	/** The modifier's class name in the game, as `modifier_stunned`; empty for a Lua script's. */
	public readonly Name: string
	/**
	 * Whether the game sends the modifier as an aura's. A read for a later time
	 * (`UnitModifierManager.ReadAt`) keeps such a one on past its `DieTime`.
	 */
	public readonly IsAura: boolean
	/** The index the game sends with the modifier. */
	public readonly Index: number
	/** The number the game tells the modifier apart by: each entry sent under it updates it. */
	public readonly SerialNumber: number
	/**
	 * Name of the ability whose id in the game's data is `DDModifierID`; `"ability_base"` when the
	 * game sends no such number or the data has no such ability.
	 */
	public readonly DDAbilityName: string
	/**
	 * Game tick the scripts got the modifier on (`GameState.CurrentGameTick`): the tick they loaded
	 * on, for one already on then.
	 */
	public readonly CreationTick: number
	/**
	 * A whole number the game sends with the modifier as `armor`, 0 when none. What it holds is
	 * each class's own: a barrier's block, Charge of Darkness's target.
	 */
	public NetworkArmor: number
	/**
	 * A whole number the game sends with the modifier as `damage`, 0 when none. What it holds is
	 * each class's own: the damage a shield has taken, a bonus it gives.
	 */
	public NetworkDamage: number
	/**
	 * The fade time the game sends with the modifier, 0 when none: the fade into invisibility
	 * `InvisibilityLevel` reads, or a value of the class's own, such as a path's speed bonus.
	 */
	public NetworkFadeTime: number
	/**
	 * A whole number the game sends with the modifier as `bonus_mana`, 0 when none; its meaning
	 * is each class's own.
	 */
	public NetworkBonusMana: number
	/**
	 * A whole number the game sends with the modifier as `bonus_health`, 0 when none; its meaning
	 * is each class's own.
	 */
	public NetworkBonusHealth: number
	/**
	 * A whole number the game sends with the modifier as `attack_speed`, 0 when none; its meaning
	 * is each class's own.
	 */
	public NetworkAttackSpeed: number
	/**
	 * A number the game sends with the modifier as `channel_time`, 0 when none; its meaning is each
	 * class's own.
	 */
	public NetworkChannelTime: number
	/**
	 * A whole number the game sends with the modifier as `movement_speed`, 0 when none; its
	 * meaning is each class's own.
	 */
	public NetworkMovementSpeed: number
	/**
	 * A number the game sends with the modifier as `move_slow`, 0 when none: a percent of the
	 * bearer's move speed it takes.
	 */
	public NetworkMoveSlow: number
	/**
	 * Percent of its full strength the modifier was applied at (`IModifier.Effectiveness`), 100
	 * by default: its special values marked `apply_effectiveness` are read scaled by it.
	 */
	public NetworkEffectiveness: number
	/**
	 * A whole number the game sends with the modifier as `bonus_all_stats`, 0 when none; its
	 * meaning is each class's own.
	 */
	public NetworkBonusAllStats: number
	/**
	 * A flag the game sends with the modifier as `subtle`, `false` when none; its meaning is each
	 * class's own.
	 */
	public NetworkSubtle: boolean
	/**
	 * A flag the game sends with the modifier as `active`, `false` when none; its meaning is each
	 * class's own.
	 */
	public NetworkIsActive: boolean
	/**
	 * Whether the game sends the modifier's bearer as within range of the aura it comes from:
	 * Degen Aura slows only then.
	 */
	public NetworkAuraWithInRange: boolean
	/**
	 * A whole number the game sends with the modifier as `activity`, 0 when none; its meaning is
	 * each class's own.
	 */
	public NetworkActivity: number
	/**
	 * Game time of the modifier's creation as the game sends it; when the game sends none, the game
	 * time its latest entry came in. `DieTime` and `ElapsedTime` count from it.
	 */
	public CreationTime: number
	/**
	 * A unit the game sends with the modifier as its custom entity, its meaning each class's own;
	 * `undefined` when it sends none, or the scripts do not have it as a unit.
	 */
	public CustomEntity: Nullable<Unit>
	/**
	 * Stacks the game sends with the modifier, 0 when none; `StackCount` unless its class counts
	 * its own.
	 */
	public InternalStackCount: number
	/**
	 * Duration the game sends with the modifier, in seconds; -1 when it sends none. `Duration`
	 * unless its class knows its own.
	 */
	public InternalDuration: number
	/** The level of its ability the game sends with the modifier; 0 when it sends none. */
	public AbilityLevel: number
	/**
	 * Whether the modifier makes its parent ethereal, as its class says: Ghost Scepter, Ethereal
	 * Blade, Decrepify.
	 */
	public IsGhost: boolean
	/** Whether the modifier's class marks it hidden; `true` unless the class sets it. */
	public IsHidden: boolean
	/**
	 * Whether the modifier's class marks it global: Stampede, Crystal Maiden's aura, Moonlight
	 * Shadow. `false` by default.
	 */
	public IsGlobally: boolean
	/**
	 * The unit the modifier is on; `undefined` while the scripts do not have that unit, and then
	 * it is on no unit's `Buffs`.
	 */
	public Parent: Nullable<Unit>
	/** The ability or item the modifier comes from; `undefined` when the scripts do not have it. */
	public Ability: Nullable<Ability>
	/** The unit that put the modifier on; `undefined` when the scripts do not have it as a unit. */
	public Caster: Nullable<Unit>
	/** The displacement the modifier carries its bearer through while it lasts, made by `CreateMotion` when the modifier appears. */
	public Motion: Nullable<Motion>
	/**
	 * The unit the game names as owner of the aura the modifier comes from; `undefined` when it
	 * names none or the scripts do not have it as a unit.
	 */
	public AuraOwner: Nullable<Unit>
	/**
	 * Whether the modifier is on a unit: `false` once it comes off its parent (`Remove`), and
	 * `true` again when the game moves it to another one.
	 */
	public IsValid: boolean
	/**
	 * Whether the modifier shows a shield round its parent now, as its class says: Aphotic Shield,
	 * Flame Guard while it has block left. `Unit.HasVisualShield` asks it of the unit's modifiers.
	 */
	public HasVisualShield: boolean
	/**
	 * Whether the modifier lifts its parent into the air as shown, as its class says: a flying
	 * courier, Tree Dance's perch.
	 */
	public ShouldDoFlyHeightVisual: boolean
	/**
	 * Whether the game sends the modifier as made under an Aghanim's Shard. The values its class
	 * reads off its ability take the shard's upgrades only then.
	 */
	public HasShard: boolean
	/**
	 * Whether the game sends the modifier as made under an Aghanim's Scepter. The values its class
	 * reads off its ability take the scepter's upgrades only then.
	 */
	public HasScepter: boolean
	/**
	 * The modifier's stacks as the game sends them, unless its class counts its own: a shield's
	 * block left.
	 */
	public get StackCount(): number
	/**
	 * How many more rounds the modifier lasts where a mode counts them down, as the Dark
	 * Carnival's Tome and Scroll of Aghanim's do; `Infinity` for one no round ends.
	 */
	public get RoundsLeft(): number
	/**
	 * Whether the modifier gives its parent the upgrade `property` names, Aghanim's Scepter's
	 * (`MODIFIER_PROPERTY_IS_SCEPTER`) or Shard's (`MODIFIER_PROPERTY_IS_SHARD`): by the name of an
	 * item's buff, or because its class declares the property, as a Tome of Aghanim's does.
	 */
	public GrantsUpgrade(property: EModifierfunction): boolean
	/** A mark its class sets: `false` by default, Linken's Sphere's while it is off cooldown. */
	public get ForceVisible(): boolean
	/**
	 * Whether the game sends its bearer's other modifiers again, unchanged, on the tick it comes
	 * off - a resend that tells nothing of who sees the unit (`Unit.IsVisibleForEnemiesLastTime`).
	 */
	public get ResendsModifiersOnRemove(): boolean
	/**
	 * Seconds the modifier lasts from `CreationTime`: the game's, unless its class knows its own,
	 * as a channel's. 0 or below for one without a duration.
	 */
	public get Duration(): number
	/**
	 * How far the modifier has faded its parent into invisibility, 0 to 1, by the fade time the
	 * network gives it: none for one whose fade time holds a value of its own
	 * (`FadeTimeIsValue`). Read only of the modifiers declaring
	 * `MODIFIER_PROPERTY_INVISIBILITY_LEVEL` (`Unit.InvisibilityLevel`): those fading their parent
	 * (`FadesParent`), and a class reading a level of its own declares it.
	 */
	public get InvisibilityLevel(): number
	/**
	 * Whether the modifier fades its parent into invisibility: the game sends it a fade time, and
	 * its class keeps no value of its own there. Its unit then lists it among the declarers of
	 * `MODIFIER_PROPERTY_INVISIBILITY_LEVEL` (`UnitModifierManager.Declaring`).
	 */
	public get FadesParent(): boolean
	/** How high the modifier lifts its parent's model, in world units; 0 for one lifting none. */
	public get DeltaZ(): number
	/**
	 * Game time the modifier runs out at, `CreationTime` plus `Duration`. For one without a
	 * duration it is no end and lies at or before `CreationTime` (`EndsAt`).
	 */
	public get DieTime(): number
	/**
	 * Game time the modifier runs out at as `DieTime` has it, `Infinity` for one without a duration:
	 * what a forecast of what it does until then ends by.
	 * @example
	 * const until = Math.min(GameState.RawGameTime + horizon, this.EndsAt)
	 */
	public get EndsAt(): number
	/**
	 * Seconds the modifier has been on by the game time its unit's values are read for
	 * (`UnitModifierManager.ReadTime`): now, or a later moment a prediction reads them at.
	 */
	public get ElapsedTime(): number
	/**
	 * Whether the modifier gives its unit a lifetime: one of those the game declares
	 * `MODIFIER_PROPERTY_LIFETIME_FRACTION` for, whose share left the game shows as a small disc
	 * beside the unit's health bar (`Unit.LifetimeFraction`).
	 */
	public get GivesLifetime(): boolean
	/**
	 * Seconds the modifier has left at the game time its unit's values are read for
	 * (`UnitModifierManager.ReadTime`): now, or the later time a prediction reads them at. 0 once
	 * it has run out and for one without a duration, where `RemainingAt` gives `Infinity`.
	 */
	public get RemainingTime(): number
	/**
	 * Seconds the modifier still has at the game time `time`: zero once it has expired,
	 * `Infinity` for one without a duration.
	 */
	public RemainingAt(time: number): number
	/** A number the game sends with the modifier as `dd_modifier_index`; `undefined` when none. */
	public get DDModifierID(): Nullable<number>
	/**
	 * A point the game sends with the modifier as `v_start`, its meaning each class's own; a new
	 * vector on each read, all `NaN` when the game sends none.
	 */
	public get vStart(): Vector4
	/**
	 * A point the game sends with the modifier as `v_end`, its meaning each class's own; a new
	 * vector on each read, all `NaN` when the game sends none.
	 */
	public get vEnd(): Vector4
	/** The ability that put the modifier on, as the game names it; empty for none known. */
	public get AbilityName(): string
	/**
	 * Whether Break turns off the modifier's ability: the `IsBreakable` key of its data, read off
	 * the game data when the scripts do not have the ability; `false` without either.
	 */
	public get IsBreakable(): boolean
	/**
	 * Whether its ability's data leaves it open to a dispel: any `SpellDispellableType` but
	 * `SPELL_DISPELLABLE_NO`, none given included. Read off the game data when the scripts do not
	 * have the ability; `false` without either.
	 */
	public get IsDispellable(): boolean
	/**
	 * Whether a dispel takes the modifier off, as its class says: a strong dispel always, a basic
	 * one unless it is a stun (`IsStunDebuff`). By default, while it has a duration.
	 */
	public get IsPurgable(): boolean
	/**
	 * Whether a strong dispel takes it off though it is not purgable (`IsPurgable`), as its class in
	 * the game's server answers: a hex. The base: no.
	 */
	public get IsPurgeException(): boolean
	/**
	 * Whether it is a stun, which a basic dispel leaves though it is purgable (`IsPurgable`), as its
	 * class in the game's server answers. The base: no.
	 */
	public get IsStunDebuff(): boolean
	/**
	 * Whether a dispel of strength `dispel` cast on its parent takes it off: one an enemy of the
	 * parent laid, as the game's purge does - a basic dispel a purgable one that is no stun, a
	 * strong one a purgable one or an exception (`IsPurgable`, `IsStunDebuff`, `IsPurgeException`).
	 * Not one an aura lays (`IsAura`: Immolation's burn, Radiance's): its aura lays it again at once.
	 * @example
	 * const freed = hero.Buffs.filter(buff => buff.DispelledBy(manta.DispelsCaster))
	 */
	public DispelledBy(dispel: SPELL_DISPELLABLE_TYPES): boolean
	/**
	 * Whether its ability goes through an enemy's spell immunity: its `AbilityImmunityType` is
	 * `SPELL_IMMUNITY_ENEMIES_YES`. Read off the game data when the scripts do not have the
	 * ability; `false` without either.
	 */
	public get CanHitSpellImmuneEnemy(): boolean
	/**
	 * Re-reads the modifier from its latest entry (`kv`). A change of parent takes it off the old
	 * one and puts it on the new; on the same parent, `force` or a change of one of its fields
	 * fires `ModifierChanged`, a change of `vStart` or `vEnd` alone does not. The SDK calls it on
	 * each entry the game sends, and as a unit or ability the entry names comes or goes.
	 */
	public Update(force?: boolean): void
	/**
	 * Path of the icon the modifier shows: its ability's (`Ability.TexturePath`) unless its class
	 * names another; empty when the scripts do not have the ability.
	 */
	public GetTexturePath(): string
	/**
	 * Whether its parent is on a team other than `ent`'s, the local player's without `ent`;
	 * `false` without a parent.
	 */
	public IsEnemy(ent?: Entity): boolean
	/**
	 * Whether what keeps its bearer alive (`PreventsDeath`) is a reincarnation: the death comes,
	 * and the bearer stands up again - Wraith King's. Not by default.
	 */
	public get Reincarnates(): boolean
	/**
	 * Whether the modifier keeps its bearer alive through `damageType` right now, the way
	 * Shallow Grave, Borrowed Time or a ready Reincarnation do: by default while the minimum
	 * health it declares is above none (`MIN_HEALTH`) - Fowl Play ready, Wraith form.
	 */
	public PreventsDeath(_damageType: DAMAGE_TYPES): boolean
	/**
	 * Whether it keeps its bearer alive through `damageType` landing at game time `time`:
	 * `PreventsDeath`, if the modifier still lasts then. Wraith King's wraith form and Supernova's
	 * egg say yes for any `time` while they are on.
	 */
	public PreventsDeathAt(time: number, damageType: DAMAGE_TYPES): boolean
	/**
	 * The displacement the modifier carries its bearer through, made once when the modifier
	 * appears: a push, a pull or a dash with its start, end and timing; `undefined` for one that
	 * moves nothing. The movement prediction of the bearer follows it while it lasts.
	 */
	public CreateMotion(): Nullable<Motion>
	/**
	 * A new circle in which the modifier changes how fast projectiles fly, asked for as it comes
	 * on: Faceless Void's Distortion Field, his Time Zone. `undefined` for one that changes none.
	 * The projectile prediction counts the circle until the modifier comes off.
	 */
	public CreateProjectileSpeedField(): Nullable<ProjectileSpeedField>
	/** Centre a leash holds its bearer around, such as Slark or the arena; `undefined` for a modifier that is no leash. */
	public get LeashAnchor(): Nullable<Vector3>
	/** Distance from `LeashAnchor` the bearer cannot leave; zero for a modifier that is no leash. */
	public get LeashRadius(): number
	/** Units a second a move order carries its parent at while it holds it in the air, as one's own Wind Waker; 0 when it cannot be steered. */
	public get SteerSpeed(): number
	/** Whether its class counts the modifier a buff (`IBuff`); `false` by default. */
	public IsBuff(): this is IBuff
	/**
	 * Whether it is a debuff - what the game leaves out of a debuff-immune unit's values
	 * (`IModifierParams.ImmuneFilter`). As the game's `IsDebuff` unless the class says otherwise:
	 * one put on a unit of a team other than its caster's; with no caster known, none.
	 */
	public IsDebuff(): this is IDebuff
	/**
	 * Its rank among the modifiers giving a property the game takes one value of - a base attack
	 * time, an attack point (`UnitModifierManager.GetConstantByPriorityInternal`): the value of the
	 * highest-ranked one counts, whatever it is. The game's `GetPriority`
	 * (`ModifierPriorityData.Default` unless its class gives its own).
	 */
	public get Priority(): number
	/**
	 * Whether its values count on a debuff-immune parent whatever the property's filter
	 * (`IModifierParams.ImmuneFilter`), as the game decides it: its ability's target flags take
	 * debuff-immune enemies (`MAGIC_IMMUNE_ENEMIES`) or its immunity type is
	 * `SPELL_IMMUNITY_ENEMIES_YES` - unless its class or its ability's class decides it on its own,
	 * as the game's do (Shiva's Guard's aura, Sharpshooter).
	 */
	public get PiercesDebuffImmunity(): boolean
	/**
	 * Whether the modifier keeps damaging its parent by itself while it lasts, a burn: as it
	 * declares `MODIFIER_PROPERTY_DAMAGE_OVER_TIME`, or as its class says of a burn that comes and
	 * goes. `DamageUntil` counts what it deals.
	 */
	public get IsDamageOverTime(): boolean
	/**
	 * Whether its damage comes as it ends however it ends, so that a dispel only brings it at once:
	 * Astral Step's mark. A dispel spares the parent what any other burn has left.
	 */
	public get PopsAsItEnds(): boolean
	/**
	 * Whether the ticks it deals its parent are those of the field its parent stands in
	 * (`DamageTicks.WhileInArea`): Rot's debuff, Radiance's burn. The field deals the unit none
	 * beside them; a burn a field lays with ticks of its own beside the field's, as Firestorm's
	 * beside its waves, is not one.
	 */
	public get TicksInArea(): boolean
	/**
	 * The damage its parent takes each time it launches an attack (`MODIFIER_EVENT_ON_ATTACK`),
	 * through its resistances as they stand - Snakebite's punish; none by default
	 * (`Unit.OwnAttackHits`).
	 */
	public get DamageOnOwnAttack(): number
	/**
	 * Health `healed` gets for a blow of `damage` that `dealer` has dealt `target`, by an attack or,
	 * given `ability`, by that; asked of the modifiers on both (`Unit.HealthStolen`). None by
	 * default. A plain share of its parent's own damage is lifesteal instead
	 * (`MODIFIER_PROPERTY_PHYSICAL_LIFESTEAL`).
	 */
	public HealFromBlow(_healed: Unit, _dealer: Unit, _target: Unit, _damage: number, _ability?: Ability): number
	/**
	 * Fraction of maximum health spent launching an attack at `target`, after current magic
	 * resistance. `cast` is the attack ability its parent's last swing cast by hand
	 * (`Unit.LastSwingAbility`): that one pays with its autocast off.
	 */
	public AttackHealthCost(_target: Unit, _cast?: Ability): number
	/**
	 * Whether the damage it keeps dealing its parent leaves it 1 health at least
	 * (`DamageTicks.SetsHealth`, `DamageTicks.Spares`): the rum's hangover. None by default.
	 */
	public get NeverKills(): boolean
	/**
	 * Whether a spell's hits add ticks through the modifier (`HitOverTime`), as it declares
	 * `MODIFIER_PROPERTY_HIT_OVER_TIME`: Searing Signet on the caster, Prophet's Pendulum on the
	 * target.
	 */
	public get AddsHitTicks(): boolean
	/**
	 * Fills `out` with the ticks that the hits of a cast of `ability` on `target`, its blow and the
	 * ticks of its damage over time, add through the modifier on the ability's owner or on the
	 * target (`Ability.DamageUntil`); they are laid as the first hit lands. Returns the ability
	 * they deal through; `undefined` for none, as by default.
	 */
	public HitOverTime(_ability: Ability, _target: Unit, _hits: DamageHits, _out: DamageTicks): Nullable<Ability>
	/**
	 * Damage the hits `hits` of a cast of `ability` on `target` deal beyond what was counted for
	 * each, as each lands, through it: none by default - a hit landing whole once the cast broke
	 * Prophet's Pendulum, counted at the share the pendulum lets through.
	 */
	public HitsBeyond(_ability: Ability, _target: Unit, _hits: DamageHits): number
	/**
	 * Whether the modifier's class declares `property`: a value it gives of it, such as a shield's
	 * block, or an event it acts on.
	 */
	public Declares(property: EModifierfunction): boolean
	/**
	 * Whether the parent's attacks differ one from the next: by its hits so far
	 * (`IModifierParams.HitsAhead`: Fury Swipes' stacks, Bash of the Deep's count) or by a proc that
	 * comes on some of them alone (`ProcsOn`), whatever property tells of it. A forecast reads each
	 * of them anew then. False by default; asked as the modifier comes.
	 */
	public get CountsHits(): boolean
	/**
	 * How far past its attack range the parent may begin a swing now, casting an attack ability by
	 * hand (`Unit.SwingReach`), as it declares `MODIFIER_PROPERTY_SWING_PROC`: Hammer of Purity's.
	 * None by default.
	 */
	public get SwingReach(): number
	/**
	 * Seconds the parent's attack stuns `target` for as it lands, `hitsAhead` of the parent's hits
	 * on it landing before (`IModifierParams.HitsAhead`), before the target's status resistance: a
	 * bash. None by default.
	 */
	public SwingStun(_target: Unit, _hitsAhead: number): number
	/**
	 * The chance proc the parent's attack on `target` carries, written into `out`: a crit, a bash's
	 * damage (`Unit.GetSwingDamage` counts it by the roll asked); `started` for a swing begun, whose
	 * crit a crit animation has shown already. Whether it carries one; none by default.
	 */
	public SwingProc(_target: Unit, _started: boolean, _out: ISwingProc): boolean
	/**
	 * The blows it deals `victim` within `horizon` seconds when something sets it off, added to
	 * `out` (`Unit.TriggeredBlows`): Counter Helix's spins as the hits on Axe count down. None by
	 * default.
	 */
	public TriggeredBlows(_victim: Unit, _horizon: number, _out: IncomingDamageEntry[]): void
	/**
	 * Game time what stands with it on next strikes round itself (`ThreatStrikes`): a mine that has
	 * primed, a cloud once it has recharged. `Infinity`, as by default, while nothing shows it will.
	 */
	public get StrikesAt(): number
	/**
	 * Whether the strike at `StrikesAt` waits for whoever comes into its reach from then on, as a
	 * cloud's does, rather than coming then whoever is there. False by default.
	 */
	public get StrikeWaits(): boolean
	/** Whether the next strike (`StrikesAt`) takes `unit` in its reach, not another in its place. True by default. */
	public MayStrike(_unit: Unit): boolean
	/**
	 * Seconds after its parent launches an attack at `target` that it launches another, a blow
	 * the game names by the modifier's ability (`Unit.AttackRepeater`): Double Trouble's second
	 * head. 0 for none, as by default.
	 */
	public AttackRepeatDelay(_target: Unit): number
	/**
	 * Writes into `out` the attacks its parent launches beside one of its own at `target`: how many,
	 * how long after it, what each deals and when they are ready. Whether it launches any; by default
	 * one like the attack itself, `AttackRepeatDelay` after each. A class that gives it declares
	 * `MODIFIER_EVENT_ON_ATTACK`.
	 * @example
	 * out.Delay = this.cachedDelay
	 * out.Bonus = this.cachedBonus
	 * out.From = ability.CooldownEndsAt
	 * out.Every = ability.MaxCooldown
	 * return true
	 */
	public AttackRepeatRule(target: Unit, out: IAttackRepeat): boolean
	/**
	 * Whether what sets it off is its parent's spells on their way, wherever the parent stands:
	 * `TriggeredBlows` is asked of it out of sight too. False by default.
	 */
	public get TriggersUnseen(): boolean
	/**
	 * Whether `shot`, just thrown at `target`, is an attack of its parent's thrown with no swing at that
	 * unit, and into `out` what it deals of the attack, its procs left out: a bounce, an arrow at a
	 * second unit. `shot` may come with no `Source` and no `IsAttack`. Asked once for each projectile
	 * thrown at a unit, of a modifier that `ThrowsAttacks`; none by default.
	 * @example
	 * out.Share = 0.75
	 * return shot.Source === this.Parent && shot.ParticlePathNoEcon === arrow
	 */
	public ThrownAttack(_shot: TrackingProjectile, _target: Unit, _out: IThrownAttack): boolean
	/**
	 * Writes into `out` what its parent sends back at `attacker` as an attack of it lands, of `raw`
	 * damage before the parent's reductions (`Unit.OwnAttackHits`): Retaliate's blow, a stun. Whether
	 * it sends anything; by default what `DamageReturnedTo` gives.
	 * @example
	 * out.Damage = this.cachedDamage
	 * out.Reflects = true
	 * return true
	 */
	public AttackAnswer(attacker: Unit, raw: number, out: IAttackAnswer): boolean
	/**
	 * Adds to `out` the blows it brings on its own parent within `horizon` seconds that are neither
	 * its damage over time nor a spell on its way (`Unit.TriggeredBlows`): the share of what a unit
	 * linked to it takes, a blow each hurt sets off (`Unit.HurtsAhead`). None by default.
	 */
	public BlowsOnBearer(_horizon: number, _out: IncomingDamageEntry[]): void
	/**
	 * Adds to `out` the stretches within `horizon` seconds it will hold its parent for later than now
	 * (`Unit.HoldsAhead`), each by `AddHold`: the stuns of Malefice yet to come. None by default.
	 */
	public HoldsAhead(_horizon: number, _out: IHoldAhead[]): void
	/**
	 * Raw damage its parent takes as one more blow of the modifier's ability each time `source`
	 * hurts it (`Unit.AddedToBlowOf`): Liquid Ice's on what its caster deals. `inflictor` is the
	 * ability that hurt it, none for an attack. None by default.
	 */
	public BlowAddedOn(_source: Unit, _inflictor: Nullable<Ability>): number
	/**
	 * The damage it blocks of each blow alone - Meat Shield's, what is left of Living Armor's: none
	 * by default (`ShieldLedger`). Of the block its class declares
	 * (`MODIFIER_PROPERTY_TOTAL_CONSTANT_BLOCK`): it is read only off a unit a modifier declares a
	 * block on.
	 */
	public get BlockOfEachHit(): number
	/**
	 * What each blow it blocks takes off its block (`BlockOfEachHit`) - Living Armor's: none by
	 * default, a block never spent.
	 */
	public get BlockLossPerHit(): number
	/**
	 * Whether the block its class declares (`MODIFIER_PROPERTY_TOTAL_CONSTANT_BLOCK`) is its
	 * parent's mana, each blow it takes spending mana as a cast does: Gorgon's Gem's. False by
	 * default.
	 */
	public get BarrierOfMana(): boolean
	/**
	 * The damage the modifier deals its parent from now until game time `time` while it keeps
	 * damaging it (`IsDamageOverTime`): the ticks it lays (`DamageOverTime`) from its
	 * `CreationTime` to its end, each through the parent's shields as the ones before left them.
	 * 0 when the scripts do not have its ability, or on a parent that is no enemy of the ability's
	 * owner but for a removal of health (`DamageTicks.Removal`), Prophet's Pendulum's.
	 * @param strength the roll, the lowest by default. At the lowest no tick counts past the moment
	 * a hero could rid itself of it (`DamageTicks.KeptUntil`), and an area's debuff the aura still
	 * keeps on (`NetworkAuraWithInRange`) ends `Duration` after the parent can walk out
	 * (`Unit.ImmobileUntil`) or after the area's end, whichever is sooner; at the others an area's
	 * debuff lasts at least to `Duration` past the area's end.
	 * @param shields the parent's shields; as they stand when not given (`ShieldLedger`)
	 * @param type counts only the ticks of this damage type
	 * @param hits takes each tick counted, named by its ability and damage type (`DamageHits.From`)
	 */
	public DamageUntil(time: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, type?: DAMAGE_TYPES, hits?: DamageHits): number
	/**
	 * Game time the last tick it deals its parent is due, of those `DamageUntil` counts to its end
	 * at the roll `strength` (the lowest by default): the one that finishes the parent, when one
	 * does. `-Infinity` when it deals none from now on.
	 */
	public DamageEndsAt(strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger): number
	/**
	 * Game time the next tick it deals its parent may land after game time `from` (now by default),
	 * as soon as it may (`DamageTicks.NextAt`); `Infinity` for none, as `DamageUntil` deals none.
	 * @example
	 * // the moment the burns on the hero hurt it next: no Armlet toggle across it
	 * const next = hero.NextDamageTickAt()
	 */
	public NextDamageTickAt(from?: number): number
	/**
	 * Health at or below which a blow kills its parent while it lasts - Ice Blast's frostbite
	 * shattering it; 0 for one that brings no such end.
	 */
	public get KillThreshold(): number
	/**
	 * What it sends back at `source` of a hit of `raw` damage of `damageType` its parent takes from
	 * it, `raw` before the parent's reductions: Blade Mail's Damage Return, Dispersion; 0 for one
	 * that sends nothing back - and for an attack's return, Retaliate's, which no spell sets off.
	 */
	public DamageReturnedTo(_source: Unit, _raw: number, _damageType: DAMAGE_TYPES): number
	/**
	 * The kind of damage `DamageReturnedTo` sends back for a hit of `damageType`: the hit's own by
	 * default.
	 */
	public ReturnedType(damageType: DAMAGE_TYPES): DAMAGE_TYPES
	/**
	 * Health below which a hit its parent outlives sets off what keeps it alive from then on -
	 * Borrowed Time's passive below its `hp_threshold`; 0 for one that sets off nothing.
	 */
	public get SavesBelow(): number
	/**
	 * The damage the next spell its parent applies at an enemy at game time `time` deals on top,
	 * as a blow of its own - Empower Spell, Khanda's and Phylactery's, while their shared cooldown
	 * is over then; 0 for one that adds nothing.
	 */
	public SpellBonusAt(_time: number): number
	/**
	 * Damage it deals its parent, before the parent's resistances, as the parent begins a spell
	 * that spends `mana` - Nether Ward's aura; 0 for one that deals none.
	 */
	public SpentManaDamage(_mana: number): number
	/**
	 * Health a second it heals its parent with while it lasts, beyond the parent's regeneration -
	 * the game leaves heals out of `HPRegen`: Cold Embrace, Voodoo Restoration, Living Armor, which
	 * declare it (`MODIFIER_PROPERTY_HEAL_OVER_TIME`); 0 for one that heals nothing.
	 */
	public get HealPerSecond(): number
	/** Health a second it heals `unit` standing around its parent with; none by default. */
	public HealOf(_unit: Unit): number
	/**
	 * The damage its parent deals `unit` around it from now until game time `time`, as one of
	 * `DamagersAround`: the ticks set off from now on, each through the unit's shields as the ones
	 * before left them. A shot already flying at the unit is not counted. 0 for a modifier whose
	 * parent damages nothing around it. A bearer on its way to the unit counts from when it has the
	 * unit in reach, at any roll but the lowest (`AroundTicks`).
	 * @param strength the roll, the lowest by default; at the lowest only the ticks set off while
	 * `unit` cannot walk out of their reach count (`Unit.ImmobileUntil`)
	 * @param shields the unit's shields; as they stand when not given (`ShieldLedger`)
	 * @param type counts only the ticks of this damage type
	 * @param hits takes each tick counted, named by its ability and damage type (`DamageHits.From`)
	 * @example
	 * let shots = 0
	 * for (const ward of Modifier.DamagersAround) {
	 * 	shots += ward.DamageAround(enemy, GameState.RawGameTime + 2)
	 * }
	 */
	public DamageAround(unit: Unit, time: number, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger, type?: DAMAGE_TYPES, hits?: DamageHits): number
	/**
	 * Game time the last tick its parent deals `unit` is due, of those `DamageAround` counts at the
	 * roll `strength` - the lowest by default; `-Infinity` for none.
	 */
	public DamageAroundEndsAt(unit: Unit, strength?: ATTACK_DAMAGE_STRENGTH, shields?: ShieldLedger): number
	/**
	 * Game time the next tick its parent deals `unit` may land after game time `from`, now by
	 * default, at the earliest it may (`DamageTicks.NextAt`); `Infinity` for none.
	 */
	public NextDamageAroundAt(unit: Unit, from?: number): number
	/**
	 * Fills `out` with the blows a buff hurting the units round its bearer deals `unit`, at the
	 * average roll. The unit need not stand within their reach: it is what a place there would cost
	 * it. Returns whether any blow is left to come; `false` for a modifier whose blows keep no circle
	 * round its bearer.
	 * @param shields the unit's shields; as they stand when not given (`ShieldLedger`)
	 * @example
	 * // what standing by the shielded enemy costs a second
	 * const cost = shield.BlowsAround(hero, blows) ? blows.Damage / blows.Interval : 0
	 */
	public BlowsAround(unit: Unit, out: BlowsAround, shields?: ShieldLedger): boolean
	/**
	 * Health regeneration a second it would give its parent with `health` of `maxHealth` and
	 * `strength` - one whose regeneration its parent's health or strength sets: Berserker's
	 * Blood's; before the parent's `RestorationAmplification`; 0 for one whose regeneration neither
	 * sets (`Unit.HealthRegenAt`).
	 */
	public HealthRegenWith(_health: number, _maxHealth: number, _strength: number): number
	/**
	 * Magic resistance in percent it would give its parent with `health` of `maxHealth` - one whose
	 * resistance its parent's health sets: Berserker's Blood's; 0 for one whose resistance it does
	 * not set (`Unit.MagicTakenAt`).
	 */
	public MagicResistWith(_health: number, _maxHealth: number): number
	/**
	 * Fills `out` with the ticks it deals its parent at `level` (`DamageTicks`): its ability's
	 * (`Ability.DamageOverTime`) by default. One dealing ticks of its own beside its ability's, as
	 * Firestorm's burn beside its waves, says them here. Returns whether it deals any.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * Whether the modifier gathers the damage its parent takes while it lasts and deals a share of
	 * it back as it ends: Orchid Malevolence's Soul Burn, Bloodthorn's Soul Rend.
	 */
	public get GathersDamage(): boolean
	/**
	 * Whether a cast of a spell or item other than its own ends the modifier, as it ends a charge:
	 * Phantom Rush, Charge of Darkness, Onslaught, Mortimer Kisses. `Unit.CastBreaksChargeWith`
	 * asks it of a cast.
	 */
	public get IsCharge(): boolean
	/**
	 * Whether its parent stays invisible through a cast of any spell or item while the modifier is
	 * on: Shadow Dance. `Unit.CastBreaksInvisibility` asks it of the unit's modifiers.
	 */
	public get KeepsInvisibilityOnCast(): boolean
	/**
	 * Whether the charge (`IsCharge`) goes on through a cast the game takes at once beside it
	 * (`DOTA_ABILITY_BEHAVIOR_IMMEDIATE`): Onslaught through Trample, Charge of Darkness through
	 * Bulldoze. Phantom Rush says no, as it is not known to.
	 */
	public get ChargeTakesInstant(): boolean
	/**
	 * Whether an order to move or attack given in the charge (`IsCharge`) ends it: Charge of
	 * Darkness. Onslaught and Mortimer Kisses take such orders as steering instead.
	 * `Unit.OrderBreaksCharge` asks it of the unit's modifiers.
	 */
	public get OrderEndsCharge(): boolean
	/**
	 * The unit states the modifier brings its parent, as its class declares them. `undefined` for
	 * a class that declares nothing, whose states the prediction learns from the game
	 * (`StateCarriers`); zero for one that brings none, such as a push that only carries.
	 */
	public get States(): Nullable<bigint>
	/**
	 * Whether its bearer sits where it cannot walk and leaves by a leap of its own, a spell it
	 * casts: Monkey King on a tree. No slow keeps such a unit where it is, as it never walked;
	 * what takes the leap away does - a silence, a hex, a stun, or a root, which disables it.
	 * `false` by default.
	 */
	public get IsPerch(): boolean
	/**
	 * Whether the modifier is a leap its bearer made itself, to end where the bearer chose: Monkey
	 * King's at a tree, off one, or his Primal Spring. The stun it shows through the flight
	 * (`States`) is no hold: the bearer lands free, to leap on or to walk. `false` by default.
	 */
	public get IsOwnLeap(): boolean
	/** Whether its class counts the modifier a disable (`IDisable`): a stun, a fear. */
	public IsDisable(): this is IDisable
	/** Whether its class counts the modifier a shield (`IShield`): a barrier, a block. */
	public IsShield(): this is IShield
	/**
	 * Whether its class counts the modifier its parent's channelling (`IChannel`): Fiend's Gate's
	 * warp, Multishot.
	 */
	public IsChannel(): this is IChannel
	/**
	 * Has its class re-read the values it takes off its ability's data. The SDK calls it as a
	 * level, an Aghanim's Scepter or Shard changes on a unit the modifier involves.
	 */
	public OnAbilityLevelChanged(): void
	/**
	 * What its class does after each entity update the game sends, while the modifier is on and the
	 * class asks for it; nothing by default.
	 */
	public PostDataUpdate(): void
	/** Has its class re-read the values it takes off its ability's data, now. */
	public ForceUpdateSpecialValues(): void
	/**
	 * Takes the modifier off its parent in the scripts alone: `IsValid` turns `false` and
	 * `ModifierRemoved` fires. `false` when it was on no unit. The SDK calls it as the game drops
	 * the modifier.
	 */
	public Remove(): boolean
	/**
	 * Whether its ability's target flags include `flag`, read off the game data when the scripts do
	 * not have the ability; `false` without either.
	 */
	public HasTargetFlags(flag: DOTA_UNIT_TARGET_FLAGS): boolean
	/**
	 * Whether `owner`, its parent by default, is magic or debuff immune; `false` while the
	 * modifier's ability belongs to an enemy of `owner` and goes through that immunity
	 * (`HasTargetFlags`, `CanHitSpellImmuneEnemy`), unless `ignoreFlags`.
	 */
	public IsMagicImmune(owner?: Nullable<Unit>, ignoreFlags?: boolean): boolean
	/**
	 * Whether Break has the modifier off: `source`, its ability's owner by default, has its
	 * passives disabled (`Unit.IsPassiveDisabled`) and its ability is one Break turns off
	 * (`IsBreakable`).
	 */
	public IsPassiveDisabled(source?: Unit): boolean
	/**
	 * Whether `source`, its parent by default, has its critical strikes suppressed
	 * (`Unit.IsSuppressCrit`).
	 */
	public IsSuppressCrit(source?: Unit): boolean
	/** Has its class re-read its values, as `ForceUpdateSpecialValues` does. */
	public TestSpecialValue(): void
}
