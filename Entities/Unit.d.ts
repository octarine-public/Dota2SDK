// AUTO-GENERATED - do not edit.
/**
 * A unit on the map: hero, creep, building, courier, ward or summon. Networked fields carry the
 * server's values; the stats built on them add what its modifiers and its unit data give.
 * @example
 * const stunned = EntityManager.GetEntitiesByClass(Unit).filter(unit => unit.IsStunned)
 */
declare class Unit extends Entity {
	/**
	 * Whether `state`, a mask in 64-bit words such as `TeamData.NPCVisibleState`, has the bit of
	 * the entity index `entId` set.
	 */
	public static IsNpcVisibleState(state: bigint[], entId: number): boolean
	/**
	 * Seconds of regeneration a unit's regeneration think pays at once, and the seconds between
	 * two thinks. In one the server sets `BaseHPRegen` anew, adds that much of it to a counter it
	 * does not send and moves the counter's whole part, rounded down, to the health, the rest left
	 * to the next think; a negative one takes the health no lower than 1. Between two thinks the
	 * health does not regenerate. A number of the server's own code: no data of the game has it.
	 */
	public static readonly RegenThinkInterval = 0.1
	/**
	 * Health the unit regenerates a second, as the server last sent it. `HPRegen` is the rate the
	 * SDK predicts health with.
	 */
	public readonly BaseHPRegen: number
	/**
	 * Mana the unit regenerates a second, as the server last sent it; out of sight `Mana` grows
	 * by it.
	 */
	public readonly ManaRegen: number
	/**
	 * Whether the game counts the unit an ancient: a spell that leaves ancients out
	 * (`DOTA_UNIT_TARGET_FLAG_NOT_ANCIENTS`) cannot target it.
	 */
	public readonly IsAncient: boolean
	/** Armor as the server sends it, before agility's and modifiers'; `Armor` is the total. */
	public readonly NetworkedBaseArmor: number
	/**
	 * Magic resistance in percent as the server sends it, before intelligence's and modifiers';
	 * `MagicalDamageResist` is the total.
	 */
	public readonly NetworkedBaseMagicResist: number
	/** The shop the game places the unit at; `DOTA_SHOP_NONE` at none. */
	public readonly CurrentShop: DOTA_SHOP_TYPE
	/** Black King Bar charges the game counts as used by the unit. */
	public readonly BKBChargesUsed: number
	/**
	 * Aeon Disk charges the game counts as used by the unit; the Aeon Disk's `CurrentCharges` is
	 * built on it.
	 */
	public readonly AeonChargesUsed: number
	/** When the unit last used a Refresher, as the game sends it. */
	public readonly RefresherUseTime: number
	/** The cooldown of the unit's last Refresher use, as the game sends it. */
	public readonly RefresherLastCooldown: number
	/** Day vision range as the server sends it; `DayVisionRange` adds modifiers. */
	public readonly NetworkedBaseDayVision: number
	/**
	 * When the unit last died, as the game sends it for heroes, Spirit Bear and the target dummy;
	 * 0 on other units.
	 */
	public readonly DeathTime: number
	/** Whether the game grants the unit a stolen Aghanim's Scepter; `HasScepter` counts it. */
	public readonly HasStolenScepter: boolean
	/** Whether the game says the unit has abilities it can upgrade. */
	public readonly HasUpgradeableAbilities: boolean
	/** Whether the game lets the unit be dominated. */
	public readonly IsDominatable: boolean
	/** Whether the game says the unit can respawn. */
	public readonly CanBeRespawn: boolean
	/**
	 * The lowest roll of the unit's base attack damage, as the game sends it. The SDK's damage
	 * reckoning starts from `AttackDamageMin` instead.
	 */
	public readonly BaseDamageMin: number
	/**
	 * The highest roll of the unit's base attack damage, as the game sends it. The SDK's damage
	 * reckoning starts from `AttackDamageMax` instead.
	 */
	public readonly BaseDamageMax: number
	/**
	 * The lowest roll of the unit's attack damage, as the server sends it. What its modifiers add
	 * before a hit comes on top (`GetAttackDamageBonus`).
	 */
	public readonly AttackDamageMin: number
	/** The highest roll of the unit's attack damage, as the server sends it. */
	public readonly AttackDamageMax: number
	/**
	 * Whether the server says the unit is moving; `GetPredictionPosition` keeps a unit that is not
	 * where it stands.
	 */
	public readonly IsMoving: boolean
	/**
	 * Whether the game flags the unit a phantom: the SDK's projectile predictions pass it by, as
	 * they do buildings.
	 */
	public readonly IsPhantom: boolean
	/** Whether the game flags the unit as summoned. */
	public readonly IsSummoned: boolean
	/**
	 * Game time the unit's last attack went off, as the server sends it; `IsAttackReady` holds
	 * once `AttackBackswing` has passed since.
	 */
	public readonly LastAttackTime: number
	/** When the unit last dealt damage, as the game sends it. */
	public readonly LastDealtDamageTime: number
	/**
	 * Move speed as the server sends it, before modifiers; `BaseMoveSpeed` applies overrides and
	 * `MoveSpeed` the rest.
	 */
	public readonly NetworkBaseMoveSpeed: number
	/** Attack range as the server sends it; `BaseAttackRange` applies overrides. */
	public readonly NetworkBaseAttackRange: number
	/** Base attack time in seconds as the server sends it; `BaseAttackTime` applies modifiers. */
	public readonly NetworkBaseAttackTime: number
	/**
	 * Whether the SDK still takes the unit to be waiting to spawn: true until the server says it
	 * spawned or, for a lane creep out of sight, its wave's time comes. While this and
	 * `IsWaitingToSpawn` hold, `Position` is the networked one.
	 */
	public PredictedIsWaitingToSpawn: boolean
	/** Current mana. Out of sight the SDK raises it by `ManaRegen` each update, up to `MaxMana`. */
	public Mana: number
	/** The most mana the unit can hold. */
	public readonly MaxMana: number
	/** Night vision range as the server sends it; `NightVisionRange` adds modifiers. */
	public readonly NetworkedBaseNightVision: number
	/** A taunt cooldown the game sends for the unit. */
	public readonly TauntCooldown: number
	/** A second taunt cooldown the game sends for the unit. */
	public readonly TauntCooldown2: number
	/** Experience the unit is worth to its killers, as the game sends it. */
	public readonly XPBounty: number
	/** Experience the unit is worth on top of `XPBounty`, as the game sends it. */
	public readonly XPBountyExtra: number
	/** The least gold the unit gives its killer, as the game sends it. */
	public readonly GoldBountyMin: number
	/** The most gold the unit gives its killer, as the game sends it. */
	public readonly GoldBountyMax: number
	/**
	 * Height of the unit's health bar as the game sets it, -1 for none: `HealthBarOffset` then
	 * takes the offset the game sends with the unit, a wearable's or the unit data's.
	 */
	public readonly HealthBarOffsetOverride: number
	/** The activity the server says the unit's model plays. */
	public readonly NetworkActivity: GameActivity
	/**
	 * `NetworkActivity` as the SDK last took it in; the two differ only between a change arriving
	 * and the update that handles it.
	 */
	public NetworkActivityPrev: GameActivity
	/**
	 * Game time an update last found the unit's networked activity, sequence or `SequenceParity`
	 * changed.
	 */
	public NetworkActivityStartTime: number
	/** Index of the sequence the server says the unit's model plays. */
	public readonly NetworkSequenceIndex: number
	/**
	 * `NetworkSequenceIndex` as the SDK last took it in; the two differ only between a change
	 * arriving and the update that handles it.
	 */
	public NetworkSequenceIndexPrev: number
	/**
	 * A number the server changes when it restarts the unit's sequence; a change starts
	 * `AnimationTime` over from `StartSequenceCycle`.
	 */
	public SequenceParity: number
	/**
	 * `SequenceParity` as the SDK last took it in; the two differ only between a change arriving
	 * and the update that handles it.
	 */
	public SequenceParityPrev: number
	/** Where the server starts the unit's sequence; `AnimationTime` starts over from it. */
	public readonly StartSequenceCycle: number
	/**
	 * Id of the player who owns the unit, -1 for none; it names the player of a unit whose
	 * `PlayerID` is -1.
	 */
	public readonly OwnerPlayerID: number
	/** A parity counter the game networks for the unit. */
	public readonly Parity: number
	/**
	 * Attack damage bonus as the server sends it; the SDK reckons the bonuses from modifiers
	 * instead (`GetAttackDamageBonus`).
	 */
	public readonly NetworkAttackDamageBonus: number
	/** The game's type flags for the unit, a bit mask; 0 for none. */
	public readonly UnitType: number
	/**
	 * Ability points left to spend, as the game sends them for heroes, Spirit Bear and the target
	 * dummy; 0 on other units.
	 */
	public readonly AbilityPoints: number
	/**
	 * When the unit was last dispelled, as the game sends it for heroes, Spirit Bear and the
	 * target dummy.
	 */
	public readonly LastDispellTime: number
	/** Refresher charges the game counts as used by the unit. */
	public readonly RefresherChargesUsed: number
	/**
	 * A total of ability points the game sends for heroes, Spirit Bear and the target dummy; 0 on
	 * other units.
	 */
	public readonly TotalAbilityPoints: number
	/**
	 * The variant of Aghanim's Scepter upgrade the unit holds: a bonus named
	 * `special_bonus_scepter_<n>` counts only while it is n.
	 */
	public readonly ScepterUpgradeID: number
	/**
	 * The variant of Aghanim's Shard upgrade the unit holds: a bonus named
	 * `special_bonus_shard_<n>` counts only while it is n.
	 */
	public readonly ShardUpgradeID: number
	/** The unit's level; `UnitLevelChanged` is emitted when it changes. */
	public Level: number
	/**
	 * Agility of a hero or Spirit Bear before bonuses, as the server sends it; 0 on other units.
	 * `TotalAgility` has the bonuses.
	 */
	public Agility: number
	/**
	 * Intelligence of a hero or Spirit Bear before bonuses, as the server sends it; 0 on other
	 * units. `BaseTotalIntellect` has the bonuses.
	 */
	public Intellect: number
	/**
	 * Strength of a hero or Spirit Bear before bonuses, as the server sends it; 0 on other units.
	 * `TotalStrength` has the bonuses.
	 */
	public Strength: number
	/**
	 * Agility of a hero or Spirit Bear with its bonuses, as the server sends it; 0 on other units.
	 * Armor and attack speed are reckoned from it.
	 */
	public TotalAgility: number
	/**
	 * Intelligence of a hero or Spirit Bear with its bonuses, as the server sends it; 0 on other
	 * units. `TotalIntellect` is what counts.
	 */
	public BaseTotalIntellect: number
	/**
	 * Strength of a hero or Spirit Bear with its bonuses, as the server sends it; 0 on other units.
	 */
	public TotalStrength: number
	/**
	 * How the unit attacks, `DOTAUnitAttackCapability` flags: melee, ranged, or
	 * `DOTA_UNIT_CAP_NO_ATTACK` for none. `UnitPropertyChanged` is emitted when it changes.
	 */
	public AttackCapabilities: number
	/**
	 * The unit's states as the server last sent them, bit n for `modifierstate` n. The state
	 * getters read `UnitStateMask`, which carries on out of sight.
	 */
	public UnitStateNetworked: bigint
	/**
	 * Whether the unit exists but has not spawned yet, as the server says; `IsSpawned` is the
	 * opposite. `UnitPropertyChanged` is emitted when it changes.
	 */
	public IsWaitingToSpawn: boolean
	/** The neutral spawner the unit belongs to; `undefined` for none or one not seen yet. */
	public Spawner: Nullable<NeutralSpawner>
	/** Activity of the animation the server last started on the unit; 0 once it ended. */
	public LastActivity: GameActivity
	/** Sequence variant of that animation (`LastActivity`); 0 once it ended. */
	public LastActivitySequenceVariant: number
	/**
	 * Game time of the tick the animation in progress began on, however late its frame showed it;
	 * 0 once it ended.
	 */
	public LastAnimationStartTime: number
	/**
	 * Game time the animation in progress ends by its sequence's length, on a whole tick; 0 when
	 * none plays or its sequence is not known.
	 */
	public LastAnimationEndTime: number
	/**
	 * Seconds from the animation's start to its cast point as the server sent it, less the
	 * fractional attack time for an attack (`AttackTimeLostToLastTick`); 0 once it ended.
	 */
	public LastAnimationRawCastPoint: number
	/**
	 * `LastAnimationRawCastPoint` rounded up to a whole tick: when after `LastAnimationStartTime`
	 * the cast or attack goes off.
	 */
	public LastAnimationCastPoint: number
	/** Playback rate of the animation in progress as the server sent it; 0 once it ended. */
	public LastAnimationPlaybackRate: number
	/** Whether the animation in progress is an attack; false once it ended. */
	public LastAnimationIsAttack: boolean
	/** Whether the animation in progress has reached its cast point (`LastAnimationCastPoint`). */
	public LastAnimationCasted: boolean
	/**
	 * Whether an animation the server started on the unit still plays: until the server ends it,
	 * its end time passes or the unit's networked activity moves off it - for an attack, off the
	 * attack activities.
	 */
	public IsInAnimation: boolean
	/** Activity of the gesture the server last added or removed; 0 once it removed them all. */
	public LastGestureActivity: GameActivity
	/** Sequence variant of the gesture the server last added; 0 once it removed them all. */
	public LastGestureSequenceVariant: number
	/** Playback rate of the gesture the server last added; 0 once it removed them all. */
	public LastGesturePlaybackRate: number
	/**
	 * Game time the unit's last attack reached its attack point on its tick; 0 before one, or after
	 * an attack animation ended short of its point. While that is under `SecondsPerAttack` ago,
	 * `AttackTimeLostToLastTick` comes off the next attack point.
	 */
	public AttackTimeAtLastTick: number
	/**
	 * Seconds the unit's last attack went off after its exact attack point, waiting for the tick:
	 * the game takes as much off the next swing's point. 0 with `AttackTimeAtLastTick`.
	 */
	public AttackTimeLostToLastTick: number
	/**
	 * How fast the SDK has the unit turning, in degrees a second and signed by side; 0 while it
	 * does not turn. The turn times start from it (`TurnTimeForAngle`).
	 */
	public YawVelocity: number
	/**
	 * Whether the NPC visibility mask of the latest team data has the unit's bit
	 * (`TeamData.NPCVisibleState`); set each time that mask arrives.
	 */
	public IsVisibleState: boolean
	/**
	 * Whether the unit is in an attack: from its attack animation's start (`AttackStarted`) until
	 * another animation or activity replaces it or it is cancelled (`AttackEnded`). A tower's,
	 * while it has a target.
	 */
	public IsAttacking: boolean
	/**
	 * Index of the unit this one began its last swing at (`AttackStarted`), kept after the swing
	 * ends: `NextSwings` has it swing at that unit again. `EntityManager.INVALID_INDEX` before one.
	 */
	public LastSwingTarget: number
	/** Game time the unit began its last swing (`AttackStarted`); `-Infinity` before one. */
	public LastSwingStart: number
	/**
	 * Seconds its last swing took to its attack point, as the game played it (the animation's cast
	 * point): its next swings take as long (`NextSwings`); 0 before one.
	 */
	public LastSwingPoint: number
	/**
	 * Whether the unit cancelled its last swing before its attack point (`AttackEnded`): no blow
	 * came of it and its attack is as ready as before it, so `NextSwings` foresees none from it
	 * until it swings again, `FirstSwings` its next one.
	 */
	public LastSwingCancelled: boolean
	/**
	 * The attack ability its last swing cast (`ExecuteOrder.Swings`: an orb cast by hand), kept
	 * after the swing ends; `undefined` for a plain swing, and for one this client did not order.
	 */
	public LastSwingAbility: Nullable<Ability>
	/**
	 * The last game time the enemy team caught sight of the unit: the game re-sends a unit's
	 * modifiers on the tick a team it was hidden from starts seeing it, and on no other - it
	 * tells neither how long they keep seeing it nor when they stop.
	 */
	public IsVisibleForEnemiesLastTime: number
	/** Whether the unit is Roshan: true for a `Roshan`, from creation on. */
	public IsRoshan: boolean
	/** Whether the unit is a courier: true for a `Courier`, from creation on. */
	public IsCourier: boolean
	/** Whether the unit is a hero (a `Hero`), illusions included; not Spirit Bear. */
	public IsHero: boolean
	/** Whether the unit is Lone Druid's Spirit Bear (a `SpiritBear`). */
	public IsSpiritBear: boolean
	/**
	 * Whether the unit is a creep (a `Creep`): lane and neutral creeps, and the summons wrapped as
	 * creeps such as Spiderlings, Warlock's Golem and Visage's Familiars.
	 */
	public IsCreep: boolean
	/** Whether the unit is a tower: true for a `Tower`, from creation on. */
	public IsTower: boolean
	/** Whether the unit is a team's fountain: true for a `Fountain`, from creation on. */
	public IsFountain: boolean
	/** Whether the unit is an Outpost: true for an `Outpost`, from creation on. */
	public IsOutpost: boolean
	/**
	 * Whether the unit is a building (a `Building`): towers, barracks, ancients, Outposts,
	 * fountains and the like.
	 */
	public IsBuilding: boolean
	/** Whether the unit is an observer or sentry ward (a `WardObserver`), which no projectile stops at. */
	public readonly IsWard: boolean
	/** Always true on a unit, false on other entities: tells a `Unit` without `instanceof`. */
	public IsUnit: boolean
	/** Not set by the SDK: always 0. */
	public IsVisibleForTeamMask: number
	/**
	 * The unit's entry in the game's unit data (`npc_units.txt`, `npc_heroes.txt`), found by its
	 * name once the game sends it; `UnitData.empty` until then or for a name it lacks.
	 */
	public UnitData: UnitData
	/**
	 * Whether a modifier that shows the unit through invisibility is on it: `modifier_truesight`,
	 * Dust of Appearance, Bloodseeker's Thirst, Bounty Hunter's Track, Nyx Assassin's
	 * `modifier_nyx_assassin_nyxth_sense_effect`. `TrueSightedChanged` is emitted when it changes.
	 */
	public IsTrueSightedForEnemies: boolean
	/**
	 * Whether a modifier that gives the enemy team its vision is on the unit: Bounty Hunter's
	 * Track, Slardar's Corrosive Haze, Bloodseeker's Thirst, Nature's Prophet's Curse of the
	 * Forest, Charge of Darkness's vision. `UnitVBEModifierChanged` is emitted when it changes.
	 */
	public HasModifierVisibleForEnemies: boolean
	/**
	 * Whether a viewer of the enemy team whose place we know sees the unit now and it is not
	 * invisible to them (`VisionSDK.EnemySees`). Kept for the local team's units; a viewer hidden
	 * from us is not in it.
	 */
	public IsInEnemySight: boolean
	/**
	 * The unit the game shows to this one's enemies where it stands hidden, and takes along with
	 * it: the cloud of Slark's Shadow Dance (`npc_dota_slark_visual`). The modifier that makes it
	 * sets it; it stays after the cloud is gone - `IsMarked` tells whether it marks the unit now.
	 */
	public Marker: Nullable<Unit>
	/**
	 * Whether an Aghanim's Scepter buff is on the unit or the item is in its inventory;
	 * `HasScepter` adds `HasStolenScepter`.
	 */
	public HasScepterModifier: boolean
	/** Whether Aghanim's Shard's buff (`modifier_item_aghanims_shard`) is on the unit. */
	public HasShardModifier: boolean
	/** Whether heals take on the unit: false while Ice Blast or Doom is on it. */
	public CanBeHealed: boolean
	/**
	 * Id of the player the unit belongs to, as the game sends it for heroes, Spirit Bear and the
	 * target dummy; -1 on other units, whose player is `OwnerPlayerID`.
	 */
	public PlayerID: number
	/**
	 * Health regenerated and not yet counted, under 1: each update adds `HPRegen`, none while it
	 * is negative, for the time passed and moves the whole points into `HPPrediction`.
	 */
	public HPRegenCounter: number
	/**
	 * Which players can control the unit, bit n for the player of id n
	 * (`IsControllableByPlayer`). `ControllableByPlayerMaskChanged` is emitted when it changes.
	 */
	public IsControllableByPlayerMask: bigint
	/** The wearables on the unit the client has seen; one seen later is added. */
	public MyWearables: Wearable[]
	/**
	 * The unit the game sets as this one's owning NPC, beside the owning entity `Owner`;
	 * `undefined` for none, or for one the client did not know when the game named it.
	 */
	public OwnerNPC: Nullable<Unit>
	/**
	 * Every modifier on the unit in the order they came on, debuffs included. `GetBuffByName`
	 * finds one by name without a pass over them.
	 */
	public readonly Buffs: Modifier[]
	/** The unit's items by slot (`TotalItems`), with lookups by slot and kind. */
	public readonly Inventory: Inventory
	/**
	 * The unit's modifiers by the properties they declare, and the game's sums of them: armor,
	 * speeds, resistances and the other stats here are read through it.
	 */
	public readonly ModifierManager: UnitModifierManager
	/** Position history, velocity and the ability version of this unit; updated once per tick. */
	public readonly Prediction: UnitPrediction
	/**
	 * The unit's ability slots as the game networks them, 31 with talents and hidden abilities;
	 * `undefined` for an empty slot or an ability not seen yet. `UnitAbilitiesChanged` follows a
	 * change.
	 */
	public readonly Spells: Nullable<Ability>[]
	/**
	 * The unit's item slots indexed by `DOTAScriptInventorySlot`: bag, backpack, stash, TP scroll
	 * and on as the game sends them; `undefined` for an empty slot or an item not seen yet.
	 */
	public readonly TotalItems: Nullable<Item>[]
	/**
	 * Where the unit's teleport in progress lands, from the particles of a Town Portal (Boots of
	 * Travel, Keen Teleport alike) or Nature's Prophet's Teleportation; invalid when none.
	 */
	public readonly TPEndPosition: Vector3
	/** Where the unit's teleport in progress set off, from the same particles; else invalid. */
	public readonly TPStartPosition: Vector3
	/**
	 * Whether the unit's networked activity is an attack's: `ACT_DOTA_ATTACK`, `ACT_DOTA_ATTACK2`
	 * or `ACT_DOTA_ATTACK_EVENT`, the swing and its backswing as the game shows them, whatever
	 * activity and variant the swing announced. A reflection (`IsReflection`) networks another as it
	 * swings: the swing it announced counts while it stands.
	 */
	public get PlaysAttack(): boolean
	/**
	 * Activity of the animation the unit's attachments stand in: `LastActivity` while it plays,
	 * else `NetworkActivity`. A swing's networked activity and sequence need not be its own; its
	 * projectile leaves from the announced one.
	 */
	public get PoseActivity(): GameActivity
	/** Sequence variant of `PoseActivity`: `LastActivitySequenceVariant` or `NetworkSequenceIndex`. */
	public get PoseSequence(): number
	/** Playback rate of `PoseActivity`: `LastAnimationPlaybackRate` or `PlaybackRate`. */
	public get PosePlaybackRate(): number
	/**
	 * Seconds `PoseActivity` has run, scaled by its playback rate; `AnimationTime` for the
	 * networked one.
	 */
	public get PoseAnimationTime(): number
	/**
	 * Armor with agility's and modifiers': `GetPhysicalArmorModifier` from `BaseArmor`. An
	 * illusion's leaves bonus armor out.
	 */
	public get Armor(): number
	/** Armor class from the unit data (`CombatClassDefend`); `ArmorType.Basic` without one. */
	public get ArmorType(): ArmorType
	/**
	 * Health the unit regenerates a second: `BaseHPRegen`, with its modifiers' for a lane creep.
	 * Out of sight `HP` grows by it.
	 */
	public get HPRegen(): number
	/**
	 * Attacks the unit makes a second: `AttackSpeed` / 100 / `BaseAttackTime`, or one per the
	 * fixed rate a modifier sets (`MODIFIER_PROPERTY_FIXED_ATTACK_RATE`).
	 */
	public get AttacksPerSecond(): number
	/**
	 * Seconds from an attack's start to its attack point before attack speed: the unit data's
	 * point plus the game's special attack delay, shortened or replaced by modifiers.
	 */
	public get AttackAnimationPoint(): number
	/**
	 * How many times faster than at base the unit attacks: `AttacksPerSecond` × `BaseAttackTime`,
	 * 1 when the latter is 0. `AttackPoint` is shortened by it.
	 */
	public get AttackHasteFactor(): number
	/**
	 * Seconds from an attack's start to the moment it goes off: `AttackAnimationPoint` /
	 * `AttackHasteFactor`, never below 0.
	 */
	public get AttackPoint(): number
	/**
	 * Seconds from the attack point until the next attack: `SecondsPerAttack` less `AttackPoint`
	 * and one tick, rounded down to whole ticks.
	 */
	public get AttackBackswing(): number
	/**
	 * Same as `SecondsPerAttack`.
	 * @deprecated Use SecondsPerAttack
	 */
	public get AttackRate(): number
	/**
	 * Attack speed as the game counts it, 100 for one attack each `BaseAttackTime`: base,
	 * agility's and modifiers', within the game's limits unless a modifier lifts them.
	 */
	public get AttackSpeed(): number
	/**
	 * The hero this one copies, an illusion's original or Morphling's replicated hero; `undefined`
	 * on a unit that copies none, on any unit but a `Hero`, and for a hero not seen yet.
	 */
	public get ReplicatingOtherHeroModel(): Nullable<Unit>
	/**
	 * Attack class from the unit data (`CombatClassAttack`); `AttackDamageType.Basic` without one.
	 */
	public get AttackDamageClassType(): AttackDamageType
	/** The mean of `AttackDamageMin` and `AttackDamageMax`. */
	public get AttackDamageAverage(): number
	/**
	 * How fast this unit's attack projectile flies, the bonuses its modifiers add counted in.
	 * A field on the way can still slow it down or hurry it: that is `ProjectileSpeedFactor`.
	 */
	public get AttackProjectileSpeed(): number
	/**
	 * Seconds per attack at 100 attack speed: `NetworkBaseAttackTime` adjusted, scaled or replaced
	 * by modifiers (`BASE_ATTACK_TIME_*`).
	 */
	public get BaseAttackTime(): number
	/**
	 * Attack range before bonuses: the lowest override a modifier sets
	 * (`ATTACK_RANGE_BASE_OVERRIDE`), else `NetworkBaseAttackRange`.
	 */
	public get BaseAttackRange(): number
	/** Base attack speed from the unit data, before agility and modifiers. */
	public get BaseAttackSpeed(): number
	/** `BaseAttackSpeed` plus `TotalAgility`: what `AttackSpeed` is reckoned from. */
	public get BaseAttackSpeedIncrease(): number
	/**
	 * Speed of the unit's attack projectile from its unit data (`ProjectileSpeed`), before
	 * modifiers; 0 when the data has none.
	 */
	public get BaseAttackProjectileSpeed(): number
	/**
	 * Seconds from an attack's start to its attack point from the unit data
	 * (`AttackAnimationPoint`), before modifiers and attack speed.
	 */
	public get BaseAttackAnimationPoint(): number
	/**
	 * Turn rate from the unit data (`MovementTurnRate`), or the highest override a modifier sets
	 * (`TURN_RATE_OVERRIDE`); `MovementTurnRate` adds the bonuses.
	 */
	public get BaseTurnRate(): number
	/**
	 * Move speed before bonuses: the lowest override a modifier sets (`MOVESPEED_BASE_OVERRIDE`),
	 * else `NetworkBaseMoveSpeed`.
	 */
	public get BaseMoveSpeed(): number
	/** Armor before agility's and modifiers': `NetworkedBaseArmor`. */
	public get BaseArmor(): number
	/**
	 * Armor from the base and from agility, scaled by the modifiers' base and total percentages;
	 * 0 while armor is ignored. `Armor` adds bonus armor to it.
	 */
	public get BaseBonusArmor(): number
	/**
	 * Armor the unit's agility gives: `TotalAgility` times the game's armor per point, scaled by
	 * modifiers (`BASE_ARMOR_PER_AGI_BONUS_PERCENTAGE`).
	 */
	public get BonusArmorPerAgility(): number
	/**
	 * Magic resistance in percent before bonuses: `NetworkedBaseMagicResist` with intelligence's,
	 * cut by modifiers' base reductions (`MAGICAL_RESISTANCE_BASE_REDUCTION`).
	 */
	public get BaseMagicalResist(): number
	/**
	 * Vision range by day: the networked base with modifiers' bonuses or a fixed vision, at least
	 * 200 when above 0; 0 while the unit is blind or not spawned.
	 */
	public get DayVisionRange(): number
	/** Game time the unit last took damage, as the server sends it. */
	public get LastDamageTime(): number
	/**
	 * Move speed now: base, its modifiers' bonuses and slows, slow resistance and the game's
	 * limits (`GetMoveSpeedModifier`).
	 */
	public get MoveSpeed(): number
	/**
	 * A speed `MoveSpeed` cannot exceed, told by a few lookups instead of the sum of its modifiers:
	 * the limit (`MoveSpeedData.Max`) while nothing on the unit lifts it, Infinity while
	 * something does.
	 * @example
	 * // Out of reach in 3 s without reading its speed.
	 * const far = unit.Distance2D(spot) > radius + unit.MoveSpeedCeiling * 3
	 */
	public get MoveSpeedCeiling(): number
	/**
	 * Whether a slow takes some of the unit's move speed: it walks slower than it would unslowed.
	 * @example
	 * const caught = enemy.IsSlowed || enemy.ImmobileUntil > GameState.RawGameTime
	 */
	public get IsSlowed(): boolean
	/**
	 * The share of its move speed the unit's slows take, `0..1`: 0 unslowed, 0.4 walking at 60%
	 * of the speed it would have unslowed.
	 * @example
	 * const crawling = enemy.SlowShare >= 0.4
	 */
	public get SlowShare(): number
	/**
	 * Velocity over the last server tick in units per second, derived from networked positions;
	 * zero while the unit is unseen or has just jumped.
	 */
	public get Velocity(): Vector3
	/**
	 * Share of magic damage the unit resists, 0.25 for 25%: base, intelligence's and modifiers'
	 * (`GetMagicalDamageResist`).
	 */
	public get MagicalDamageResist(): number
	/**
	 * Same as `MoveSpeed`.
	 * @deprecated Use MoveSpeed
	 */
	public get Speed(): number
	/** Seconds between the unit's attacks: 1 / `AttacksPerSecond`. */
	public get SecondsPerAttack(): number
	/**
	 * Share of a debuff's duration the unit resists, at most the game's bound
	 * (`StatusResistanceData.Max`), against no caster in particular; `GetDebuffDurationFactor`
	 * takes one.
	 */
	public get StatusResistance(): number
	/**
	 * Item Potency of the unit's attacks, in percent: how strongly they apply what items do on a
	 * hit, scaling every value an item marks `apply_effectiveness`. 100 plus what its modifiers add
	 * to every attack (`MODIFIER_PROPERTY_ATTACK_POTENCY`) - an illusion's `modifier_illusion` its
	 * creator's; `AttackPotencyOn` counts what applies on one target alone.
	 */
	public get AttackPotency(): number
	/**
	 * Item Potency, in percent, of the unit's attack on `target`: `AttackPotency` with what its
	 * modifiers add on that target alone (Backstab's from behind).
	 */
	public AttackPotencyOn(target: Unit): number
	/** The share of attacks on the unit it evades (`UnitModifierManager.Evasion`). */
	public get Evasion(): number
	/**
	 * The share of a debuff's duration of `caster` the unit takes: what its status resistance
	 * against that caster leaves, times the caster's debuff amplification on it - no less than the
	 * game's bound leaves (`StatusResistanceData.Max`).
	 */
	public GetDebuffDurationFactor(caster?: Unit): number
	/**
	 * The unit's spell amplification in percent, without the kinds that count only against some
	 * targets (`EffSpellAmpOn` takes a target).
	 */
	public get SpellAmp(): number
	/**
	 * Percent more damage spells deal to the unit: its modifiers'
	 * `SPELL_AMPLIFY_PERCENTAGE_TARGET` added up.
	 */
	public get SpellAmpTarget(): number
	/** 1 + `SpellAmp` / 100: the factor the unit's spell damage is multiplied by. */
	public get EffSpellAmp(): number
	/**
	 * One plus the unit's spell amplification on `target`: some counts only against some targets,
	 * some for abilities alone and not for an item's damage (`fromItem`)
	 * (`UnitModifierManager.GetSpellAmplification`).
	 */
	public EffSpellAmpOn(target?: Unit, fromItem?: boolean): number
	/** 1 + `SpellAmpTarget` / 100: the factor spell damage on the unit is multiplied by. */
	public get EffSpellAmpTarget(): number
	/**
	 * Intelligence with its bonuses (`BaseTotalIntellect`); 0 while a modifier takes it away
	 * (Ogre Magi's Dumb Luck).
	 */
	public get TotalIntellect(): number
	/**
	 * Vision range at night: the networked base with modifiers' bonuses or a fixed vision, at
	 * least 200 when above 0; 0 while the unit is blind or not spawned.
	 */
	public get NightVisionRange(): number
	/** Vision range now: `NightVisionRange` at night, `DayVisionRange` otherwise. */
	public get VisionRange(): number
	/**
	 * Same as `DayVisionRange`.
	 * @deprecated Use DayVisionRange
	 */
	public get DayVision(): number
	/**
	 * Same as `NightVisionRange`.
	 * @deprecated Use NightVisionRange
	 */
	public get NightVision(): number
	/**
	 * Same as `VisionRange`.
	 * @deprecated Use VisionRange
	 */
	public get Vision(): number
	/** The unit's player colour by team slot (`PlayerCustomData.Color`); red without one. */
	public get Color(): Color
	/**
	 * Turn rate with modifiers: `BaseTurnRate` plus `TURN_RATE_CONSTANT`, times
	 * `TURN_RATE_PERCENTAGE`. The turn times are reckoned from it.
	 */
	public get MovementTurnRate(): number
	/**
	 * Whether the game flags the unit a clone, or it is Arc Warden's Tempest Double; Meepo's class
	 * adds his clones. `UnitPropertyChanged` is emitted when the game's flag changes.
	 */
	public get IsClone(): boolean
	/** Whether the unit is the local player's hero; always false on a unit that is no `Hero`. */
	public get IsMyHero(): boolean
	/** Whether the unit cannot walk: rooted, stunned or nightmared. */
	public get IsMovementImpaired(): boolean
	/** The mean of `GoldBountyMin` and `GoldBountyMax`. */
	public get GoldBountyAverage(): number
	/**
	 * Whether the unit is an illusion: one of the illusion modifiers is on it or the game flags it,
	 * reflections (`IsReflection`) included. A `Hero` is one while it copies another
	 * (`ReplicatingOtherHeroModel`).
	 */
	public get IsIllusion(): boolean
	/**
	 * Whether a modifier marks the unit a reflection: Terrorblade's Conjure Image, Dark Seer's Wall
	 * of Replica, Bane's and Morphling's illusions, Dazzle's Nothl Projection soul,
	 * `modifier_vengefulspirit_hybrid_special`. Reflections count as `IsIllusion` too.
	 */
	public get IsReflection(): boolean
	public get IsHideWorldHud(): boolean
	/**
	 * Game time the unit's healing stays off till as its modifiers stand
	 * (`MODIFIER_PROPERTY_DISABLE_HEALING`: Ice Blast's frostbite, Doom). Nothing adds to its
	 * health before then: no regeneration, heal or lifesteal, nor the health a gain of strength
	 * brings (an Armlet's, `item_armlet.UnholyHealsFrom`), while what takes its health does, a
	 * negative regeneration too. `Infinity` under one without an end, -Infinity while it heals.
	 * `HealthAt`, `DiesAt` and `HealOverTimeUntil` count by it.
	 * @example
	 * const heals = GameState.RawGameTime >= hero.HealingDisabledUntil
	 */
	public get HealingDisabledUntil(): number
	/**
	 * What the unit's modifiers leave of any health restored to it, a share: 0.5 under Eye of
	 * Skadi's cold, over 1 with a Sange. `HPRegen` has it in already; lifesteal takes it.
	 * @example
	 * const bonusRegen = 20 * hero.RestorationAmplification
	 */
	public get RestorationAmplification(): number
	/**
	 * What the unit gets of a heal, a share: `RestorationAmplification` with what its modifiers add
	 * to heals alone (Shallow Grave); 2 at most. The healer's `HealingGiven` multiplies it.
	 * @example
	 * const healed = 250 * hero.HealAmplification * healer.HealingGiven
	 */
	public get HealAmplification(): number
	/**
	 * What the unit's modifiers make of a heal it gives, to itself too, a share: 1.1 with a Holy
	 * Locket. Lifesteal and regeneration take none of it.
	 */
	public get HealingGiven(): number
	/**
	 * Whether a modifier on the unit suppresses its critical strikes
	 * (`MODIFIER_PROPERTY_SUPPRESS_CRIT`).
	 */
	public get IsSuppressCrit(): boolean
	/**
	 * Whether a modifier marks the unit a strong illusion: Arc Warden's Tempest Double, Morphling's
	 * replicate, Muerta's Parting Shot soul, Dazzle's Nothl Projection soul,
	 * `modifier_vengefulspirit_hybrid_special`.
	 */
	public get IsStrongIllusion(): boolean
	/**
	 * Same as `IsIllusion`.
	 * @deprecated use IsIllusion or IsStrongIllusion
	 */
	public get IsHiddenIllusion(): boolean
	/**
	 * Whether the unit comes back when it dies: it holds an Aegis (`HasAegis`). Wraith King adds
	 * his Reincarnation.
	 */
	public get CanReincarnate(): boolean
	/**
	 * Whether the unit can use every item it holds: false while an illusion's modifier that limits
	 * its items is on it - `modifier_illusion`, `modifier_manta`, Chaos Knight's Phantasm,
	 * `modifier_vengefulspirit_hybrid_special`.
	 */
	public get CanUseAllItems(): boolean
	/**
	 * Whether the game turns the unit's casts away whatever its states, so no ability or item of
	 * it `CanBeCasted`: the Dark Carnival's airlock (`modifier_dark_carnival_airlock_immunity`).
	 */
	public get IsCastRefused(): boolean
	/** Whether the fountain makes the unit invulnerable (`modifier_fountain_invulnerability`). */
	public get IsFountainInvulnerable(): boolean
	/**
	 * Whether the unit moves and attacks though invulnerable: in its fountain
	 * (`IsFountainInvulnerable`), as the soul of Dazzle's Nothl Projection, or revived in Dark
	 * Carnival while its protection lasts. `CanMove` and `IsAttackImpaired` let such a unit act.
	 */
	public get ActsInvulnerable(): boolean
	/**
	 * Whether the unit attacks though invulnerable: one that acts so (`ActsInvulnerable`), or Storm
	 * Spirit in Ball Lightning, whom the ball carries while he attacks and turns to his target.
	 * `IsAttackImpaired` lets such a unit attack.
	 */
	public get AttacksInvulnerable(): boolean
	/** Whether the unit is Arc Warden's Tempest Double; once marked, it stays one for its life. */
	public get IsTempestDouble(): boolean
	/**
	 * Same as `IsChargeOfDarkness`.
	 * @deprecated use IsChargeOfDarkness
	 */
	public get IsCharge(): boolean
	/** Whether the unit is charging with Spirit Breaker's Charge of Darkness. */
	public get IsChargeOfDarkness(): boolean
	/**
	 * Whether a modifier on the unit blocks the next spell cast at it: a ready Linken's Sphere or
	 * Mirror Shield, a Linken's shield cast on it, Roshan's ready spell block.
	 */
	public get IsLinkensProtected(): boolean
	/**
	 * Whether the unit is neither an illusion nor a Tempest Double, as a player's own hero is.
	 * Meepo's class also leaves his clones out.
	 */
	public get CanBeMainHero(): boolean
	/**
	 * Whether the unit is rooted and cannot walk: `MODIFIER_STATE_ROOTED` in `UnitStateMask`.
	 */
	public get IsRooted(): boolean
	/**
	 * Whether a command restriction takes the unit out of its owner's hands:
	 * `MODIFIER_STATE_COMMAND_RESTRICTED` in `UnitStateMask`.
	 */
	public get IsCommandRestricted(): boolean
	/**
	 * Whether the unit can use the items in its backpack: `MODIFIER_STATE_CAN_USE_BACKPACK_ITEMS`
	 * in `UnitStateMask`. `Item.CanBeUsable` counts the backpack slots then.
	 */
	public get CanUseBackpack(): boolean
	/**
	 * Whether the unit's casts leave its channel going: `MODIFIER_STATE_CASTS_IGNORE_CHANNELING` in
	 * `UnitStateMask`, as Pugna has it. `CastBreaksChannelWith` answers for one cast.
	 */
	public get CastsIgnoreChanneling(): boolean
	/**
	 * Whether the unit ignores move and attack orders:
	 * `MODIFIER_STATE_IGNORING_MOVE_AND_ATTACK_ORDERS` in `UnitStateMask`. `IsAttackImpaired`
	 * counts it.
	 */
	public get IgnoreMoveAndAttackOrders(): boolean
	/**
	 * Whether slows take nothing off the unit's move speed: `MODIFIER_STATE_UNSLOWABLE` in
	 * `UnitStateMask`.
	 */
	public get IsUnslowable(): boolean
	/** Whether the unit cannot attack: `MODIFIER_STATE_DISARMED` in `UnitStateMask`. */
	public get IsDisarmed(): boolean
	/**
	 * Whether attacks cannot hit the unit but for magical ones (`CanHitAttackImmune`):
	 * `MODIFIER_STATE_ATTACK_IMMUNE` in `UnitStateMask`.
	 */
	public get IsAttackImmune(): boolean
	/** Whether the unit cannot cast its spells: `MODIFIER_STATE_SILENCED` in `UnitStateMask`. */
	public get IsSilenced(): boolean
	/** Whether the unit cannot use its items: `MODIFIER_STATE_MUTED` in `UnitStateMask`. */
	public get IsMuted(): boolean
	/**
	 * Whether the unit's attacks count as melee whatever its attack capability:
	 * `MODIFIER_STATE_ATTACKS_ARE_MELEE` in `UnitStateMask`.
	 */
	public get IsAttacksAreMelee(): boolean
	/**
	 * Whether the unit is stunned and does nothing: `MODIFIER_STATE_STUNNED` in `UnitStateMask`.
	 */
	public get IsStunned(): boolean
	/**
	 * Whether a nightmare puts the unit to sleep and it does nothing: `MODIFIER_STATE_NIGHTMARED`
	 * in `UnitStateMask`.
	 */
	public get IsNightmared(): boolean
	/**
	 * Whether the unit is hexed: it walks, but neither attacks, casts nor uses items.
	 * `MODIFIER_STATE_HEXED` in `UnitStateMask`.
	 */
	public get IsHexed(): boolean
	/**
	 * Whether the unit's passives are broken, so the breakable modifiers of its abilities give
	 * nothing: `MODIFIER_STATE_PASSIVES_DISABLED` in `UnitStateMask`.
	 */
	public get IsPassiveDisabled(): boolean
	/**
	 * Whether the unit is tethered, as by Duel or Dead in the Water: `MODIFIER_STATE_TETHERED` in
	 * `UnitStateMask`.
	 */
	public get IsTethered(): boolean
	/**
	 * Whether the unit is invisible: `MODIFIER_STATE_INVISIBLE` in `UnitStateMask`, or faded past
	 * half (`InvisibilityLevel` above 0.5). `IsTrueSightedForEnemies` tells whether it is revealed.
	 */
	public get IsInvisible(): boolean
	/**
	 * Whether the unit's enemies do not see it for its invisibility: `IsInvisible` with no true
	 * sight on it (`IsTrueSightedForEnemies`), or with one it is immune to (`IsTrueSightImmune`), as
	 * under Smoke of Deceit or Shadow Dance.
	 */
	public get IsInvisibleForEnemies(): boolean
	/** Whether the unit is in `MODIFIER_STATE_NO_TEAM_MOVE_TO` (`UnitStateMask`). */
	public get IsNoTeamMoveTo(): boolean
	/**
	 * Whether the unit is invulnerable: attacks pass it over, and so do spells cast at a unit
	 * unless they target invulnerable ones. `MODIFIER_STATE_INVULNERABLE` in `UnitStateMask`.
	 */
	public get IsInvulnerable(): boolean
	/**
	 * Whether neither attacks nor spells cast at a unit can target the unit:
	 * `MODIFIER_STATE_UNTARGETABLE` in `UnitStateMask`.
	 */
	public get IsUntargetable(): boolean
	/**
	 * Whether `by` can aim neither an attack nor a cast at a unit at this one: it is untargetable
	 * to all (`IsUntargetable`), or to the side `by` is on - `MODIFIER_STATE_UNTARGETABLE_ENEMY`
	 * for an enemy of it, `MODIFIER_STATE_UNTARGETABLE_ALLIED` for an ally,
	 * `MODIFIER_STATE_UNTARGETABLE_SELF` for itself. Dark Willow in her Shadow Realm is so to both
	 * sides and not to herself; an area still takes her.
	 * @example
	 * const aimable = enemy.IsVisible && !enemy.UntargetableBy(hero)
	 */
	public UntargetableBy(by: Unit): boolean
	/**
	 * Whether the unit is spell immune: a spell that cannot hit spell-immune enemies, or allies
	 * for an ally, cannot target it. `MODIFIER_STATE_MAGIC_IMMUNE` in `UnitStateMask`.
	 */
	public get IsMagicImmune(): boolean
	/**
	 * Whether the unit is debuff immune: its stats leave out what debuffs that do not pierce the
	 * immunity take. `MODIFIER_STATE_DEBUFF_IMMUNE` in `UnitStateMask`.
	 */
	public get IsDebuffImmune(): boolean
	/**
	 * Whether the unit's allies can attack it to deny it: `MODIFIER_STATE_SPECIALLY_DENIABLE` in
	 * `UnitStateMask`. `Creep` also counts health at half or less, `Tower` at a tenth or less; a
	 * ward is always deniable.
	 */
	public get IsDeniable(): boolean
	/**
	 * Whether the backswing of the unit's last attack is over: `AttackBackswing` has passed since
	 * `LastAttackTime`.
	 */
	public get IsAttackReady(): boolean
	/**
	 * Whether the unit cannot attack however long it waits: invulnerable but for
	 * `AttacksInvulnerable`, disarmed, ignoring move and attack orders, or with no attack at all
	 * (`DOTA_UNIT_CAP_NO_ATTACK`, a Proximity Mine's).
	 */
	public get IsAttackImpaired(): boolean
	/** Whether the unit holds an Aegis: `modifier_item_aegis` is on it. */
	public get HasAegis(): boolean
	/**
	 * Whether the unit's intelligence counts: false while Ogre Magi's Dumb Luck is on it, which
	 * leaves `TotalIntellect` at 0.
	 */
	public get HasIntellect(): boolean
	/** Whether the unit shows no health bar: `MODIFIER_STATE_NO_HEALTH_BAR` in `UnitStateMask`. */
	public get HasNoHealthBar(): boolean
	/**
	 * Whether units pass through the unit: `MODIFIER_STATE_NO_UNIT_COLLISION` in `UnitStateMask`.
	 */
	public get HasNoCollision(): boolean
	/**
	 * Whether ground units have to walk around this one: false for flyers, for units without
	 * collision, and for dummies such as the announcer.
	 */
	public get BlocksPathing(): boolean
	/**
	 * Whether the unit is blind: `MODIFIER_STATE_BLIND` in `UnitStateMask`. Its vision ranges
	 * read 0 then.
	 */
	public get IsBlind(): boolean
	/**
	 * Whether true sight does not reveal the unit: `MODIFIER_STATE_TRUESIGHT_IMMUNE` in
	 * `UnitStateMask`.
	 */
	public get IsTrueSightImmune(): boolean
	/**
	 * Whether the unit is fading into invisibility and not invisible yet: `InvisibilityLevel` above
	 * 0 and at most 0.5.
	 */
	public get IsInFadeTime(): boolean
	/** Whether some player can control the unit: `IsControllableByPlayerMask` is not 0. */
	public get IsControllableByAnyPlayer(): boolean
	/**
	 * Same as `IsRanged`.
	 * @deprecated
	 */
	public get IsRangeAttacker(): boolean
	/**
	 * Whether the unit has Aghanim's Shard: its buff is on it (`HasShardModifier`).
	 * `HasShardChanged` is emitted when it changes.
	 */
	public get HasShard(): boolean
	/**
	 * How many more rounds the unit keeps the upgrade `property` names (Aghanim's Scepter's or
	 * Shard's) from a buff no item it carries gives: `Infinity` for good, as an eaten Shard's, the
	 * rounds a Dark Carnival Tome or Scroll of Aghanim's has left, 0 without one.
	 * @example
	 * const covered = hero.UpgradeRoundsLeft(EModifierfunction.MODIFIER_PROPERTY_IS_SCEPTER)
	 */
	public UpgradeRoundsLeft(property: EModifierfunction): number
	/**
	 * Whether the unit has Aghanim's Scepter: a scepter buff or the item in its inventory
	 * (`HasScepterModifier`), or a stolen one (`HasStolenScepter`). `HasScepterChanged` is emitted
	 * when a change of its modifiers or items changes it.
	 */
	public get HasScepter(): boolean
	/** Whether the unit has an inventory, as its unit data says (`UnitData.HasInventory`). */
	public get HasInventory(): boolean
	/**
	 * Height of the unit's health bar over its origin: the game's override
	 * (`HealthBarOffsetOverride`), else the offset the game sends with the unit, a wearable's, or
	 * its unit data's.
	 */
	public get HealthBarOffset(): number
	/**
	 * The unit's name for display from its unit data (`UnitData.WorkshopName`): its
	 * `workshop_guide_name`, else one made of its unit name.
	 */
	public get WorkshopName(): string
	/**
	 * How far the unit has faded into invisibility, 0 to 1: the furthest of its modifiers that
	 * declare `MODIFIER_PROPERTY_INVISIBILITY_LEVEL` (`Modifier.InvisibilityLevel`) - the rest fade
	 * it none, and their fade times are not read.
	 */
	public get InvisibilityLevel(): number
	/** Whether the local player can control the unit; false while there is no local player. */
	public get IsControllable(): boolean
	/** Whether the unit attacks in melee: `DOTA_UNIT_CAP_MELEE_ATTACK` in `AttackCapabilities`. */
	public get IsMelee(): boolean
	/** Whether the unit attacks at range: `DOTA_UNIT_CAP_RANGED_ATTACK` in `AttackCapabilities`. */
	public get IsRanged(): boolean
	/**
	 * Whether the game counts the unit as a hero though it is none (the `UnitType` bit it gives
	 * Spirit Bear): what a rule for heroes and the units like them reads.
	 */
	public get IsConsideredHero(): boolean
	/**
	 * Id of the player the game counts as the unit's owner: a hero's or Spirit Bear's own
	 * `PlayerID`, that of the hero or bear owning any other unit, a courier's `OwnerPlayerID`; -1
	 * for none. Abilities that spare "her controlled units" compare it - Winter's Curse, Tag Team.
	 */
	public get PlayerOwnerID(): number
	/** Whether the unit has spawned: `IsWaitingToSpawn` is false. */
	public get IsSpawned(): boolean
	/** `Mana` as a percentage of `MaxMana`; 0 when `MaxMana` is 0. */
	public get ManaPercent(): number
	/** `Mana` as a fraction of `MaxMana`, 1 when full; 0 when `MaxMana` is 0. */
	public get ManaPercentDecimal(): number
	/**
	 * What the unit's barriers against every kind of damage can still take off blows, as they
	 * stand: Aphotic Shield's pool, the mana Gorgon's Gem spends (`UnitModifierManager.GetBarrier`).
	 */
	public get Barrier(): number
	/**
	 * The part of `Barrier` that is the unit's mana (`Modifier.BarrierOfMana`): a mana cost spends
	 * it as a blow does. 0 without such a barrier.
	 */
	public get ManaBarrier(): number
	/** `HP` with `Barrier` on top: the damage after its armor and resistances the unit takes before it dies. */
	public get EffectiveHP(): number
	/**
	 * `MaxHP` with the most `Barrier` holds: a barrier of mana when the mana is full, any other as
	 * it stands. `EffectiveHP` over it is the share of health and barrier the unit has left.
	 */
	public get EffectiveMaxHP(): number
	/** The unit's minimap icon from its unit data (`UnitData.MinimapIcon`). */
	public get MinimapIcon(): string
	/** The size of the unit's minimap icon from its unit data; -1 when the data gives none. */
	public get MinimapIconSize(): number
	/**
	 * The unit's states, bit n for `modifierstate` n: the server's, carried on out of sight by the
	 * modifiers that come and go (`UnitPrediction.StateMask`), plus those `ExpectState` records.
	 * `UnitStateNetworked` is the server's mask alone.
	 */
	public get UnitStateMask(): bigint
	/** The states in `UnitStateMask` as a list, lowest first; a new array on each read. */
	public get UnitState(): modifierstate[]
	/**
	 * Whether a ghost form is on the unit (`MODIFIER_PROPERTY_GHOST`): Ghost Scepter, Ethereal
	 * Blade, Decrepify. Attacks deal it no physical damage then (`GetEffectiveDamageResist`). One gone
	 * by the time its values are read for (`UnitModifierManager.ReadAt`) does not count.
	 */
	public get IsGhost(): boolean
	/** Same as `IsGhost`. */
	public get IsEthereal(): boolean
	/**
	 * Whether Riki's permanent invisibility (`modifier_riki_permanent_invisibility`) or Treant's
	 * Nature's Guise (`modifier_treant_natures_guise_invis`) is on the unit.
	 */
	public get CanUseAbilitiesInInvisibility(): boolean
	/**
	 * The unit's items in its main slots in slot order, then its TP scroll and its neutral item
	 * (`Inventory.Items`); a new array on each read.
	 */
	public get Items(): Item[]
	/** Radius of the unit's hull from its unit data (`UnitData.HullRadius`): 24 for most heroes. */
	public get HullRadius(): number
	/** Room kept around the unit's hull, from its unit data (`UnitData.CollisionPadding`). */
	public get CollisionPadding(): number
	/** `HullRadius` plus `CollisionPadding`. */
	public get PaddedCollisionRadius(): number
	/**
	 * How near a projectile's run over the ground has to come to the unit to land, from its unit
	 * data (`UnitData.ProjectileCollisionSize`); `HullRadius` when the data gives none.
	 */
	public get ProjectileCollisionSize(): number
	/**
	 * The unit's primary attribute: the one its unit data names, or the one a modifier turns it to
	 * (`MODIFIER_PROPERTY_BECOME_STRENGTH` and the like).
	 */
	public get PrimaryAttribute(): Attributes
	/**
	 * Same as `PrimaryAttribute`.
	 * @deprecated use PrimaryAttribute
	 */
	public get PrimaryAtribute(): Attributes
	/** Whether the server says the unit still has turning to do: `RotationDifference` is not 0. */
	public get IsRotating(): boolean
	/**
	 * Whether one of the unit's abilities, or an item in its main slots, TP slot or neutral slot
	 * (`Inventory.IsChanneling`), channels now.
	 */
	public get IsChanneling(): boolean
	/**
	 * Whether the unit is in a channel a cast of another spell or item can end: one of its abilities
	 * or items channels and does not take casts (`Ability.ChannelTakesCasts`), as Lich's Sinister
	 * Gaze with Aghanim's Scepter does. `CastBreaksChannelWith` answers for one cast: a cast that
	 * keeps channels (`Ability.KeepsChannel`) ends none.
	 */
	public get CastBreaksChannel(): boolean
	/**
	 * Whether a cast of `ability` at `target` ends the channel the unit is in: the channel is one a
	 * cast can end (`CastBreaksChannel`), and the cast does not keep it (`Ability.KeepsChannel`).
	 * Nether Blast in Life Drain ends nothing, a walk into its range first does.
	 * @param target The unit or the point the cast is aimed at; none for one in cast range.
	 */
	public CastBreaksChannelWith(ability: Ability, target?: Entity | Vector3): boolean
	/**
	 * Whether the unit runs a charge a cast of a spell or an item ends (`Modifier.IsCharge`):
	 * Phantom Rush, Charge of Darkness, Onslaught, Mortimer Kisses. `CastBreaksChargeWith` answers
	 * for one cast.
	 */
	public get CastBreaksCharge(): boolean
	/**
	 * Whether the unit runs a charge an order to move or attack ends (`Modifier.OrderEndsCharge`):
	 * Charge of Darkness. A script holds its orders while it runs.
	 * @example
	 * if (!hero.OrderBreaksCharge) {
	 * 	hero.AttackTarget(target)
	 * }
	 */
	public get OrderBreaksCharge(): boolean
	/**
	 * Whether a cast of a spell or an item ends the unit's invisibility: it is invisible and none
	 * of its buffs keeps it so through a cast (`Modifier.KeepsInvisibilityOnCast`: Shadow Dance).
	 * Even a Power Treads toggle ends Shadow Blade's.
	 */
	public get CastBreaksInvisibility(): boolean
	/**
	 * Whether a cast of `ability` ends the charge the unit runs (`Modifier.IsCharge`): any cast but
	 * one of the charge's own ability, and but one the game takes at once (`IMMEDIATE`) where the
	 * charge lets it (`Modifier.ChargeTakesInstant`). Trample in Onslaught's windup leaves the
	 * windup on; a Pulverize in the charge stops it short of the target.
	 */
	public CastBreaksChargeWith(ability: Ability): boolean
	/**
	 * Whether the unit is busy with a cast an order would cut short: one of its spells in its cast
	 * point, or winding up after it (`Ability.IsWindingUp`) - Hoof Stomp.
	 */
	public get IsInAbilityPhase(): boolean
	/**
	 * Game time until which the unit is busy with a cast that strikes nobody
	 * (`Ability.LeavesCasterOpen`): the rest of its cast point and its whole channel. Now while it
	 * is in none.
	 * @example
	 * if (boss.OpenUntil > GameState.RawGameTime + hero.SecondsPerAttack) {
	 * 	hero.AttackTarget(boss)
	 * }
	 */
	public get OpenUntil(): number
	/**
	 * Whether the unit is busy only with a windup a walk order steers (`Ability.SteeredInWindup`):
	 * it walks where ordered with it, no cast point of its on.
	 */
	public get IsSteeredInWindup(): boolean
	/**
	 * Share of physical damage the unit's armor takes off: 0.06 × `Armor` / (1 + 0.06 × |`Armor`|),
	 * below 0 for negative armor.
	 */
	public get PhysicalDamageResist(): number
	/**
	 * The unit's name, as `npc_dota_hero_axe`: from the `UnitNames` string table, else the
	 * entity's own name. `UnitData` is found by it.
	 */
	public get Name(): string
	/**
	 * Game time the unit's position was last known: now while it is seen; while it is not, its last
	 * sighting, or a hint of it since - a particle of its cast, a teleport, a fog position a script
	 * set (maphack's, `LastPredictedPositionUpdate`).
	 * @example
	 * const unseenFor = GameState.RawGameTime - enemy.SeenAt
	 */
	public get SeenAt(): number
	/**
	 * Whether the unit, not seen, is known to stand where a unit the game shows stands (`Marker`),
	 * tick by tick: Slark in his Shadow Dance, under its cloud. Nothing can be aimed at it, an area
	 * cast where it stands takes it.
	 * @example
	 * const placed = enemy.IsVisible || enemy.IsMarked
	 */
	public get IsMarked(): boolean
	/**
	 * Whether the unit is seen, or unseen still walks the course it was last seen on: no hint since
	 * placed it off that course (`HintAt`), and our sight did not rule the course out
	 * (`UnitPrediction.CourseRuledOut`).
	 */
	public get CourseKnown(): boolean
	/**
	 * Changes of course a second the unit is expected to make (starts, stops and turns of its
	 * walk), as it was seen to make them of late, weighed with `PredictionTuning.CoursePriorRate`:
	 * high for one that jukes, close to the prior for one watched little or long out of sight.
	 * @example
	 * const keepsCourse = Math.exp(-enemy.CourseChangeRate * hitTime)
	 */
	public get CourseChangeRate(): number
	/**
	 * Where the server puts the unit, seen or not: `VisualPosition` while a frame draws,
	 * `NetworkedPosition` otherwise. `Position` takes an unseen unit's last known place instead.
	 */
	public get RealPosition(): Vector3
	/**
	 * Where the unit is: while seen, where the server puts it; while not, where it was last known
	 * (`PredictedPosition`) - its last sighting, or the latest hint of it since, the SDK's or a
	 * script's: a fog position set with it (`FogVisiblePosition`) is not taken over a newer hint.
	 */
	public get Position(): Vector3
	/**
	 * Whether the unit flies, by its unit data (`DOTA_UNIT_CAP_MOVE_FLY`) or a modifier
	 * (`MODIFIER_STATE_FLYING`): its sight then needs no line of sight (`VisionSDK.Sees`).
	 */
	public get HasFlyingVision(): boolean
	/**
	 * Whether the unit moves over trees and cliffs as a flyer does: it flies (`HasFlyingVision`),
	 * or flies for pathing only (`MODIFIER_STATE_FLYING_FOR_PATHING_PURPOSES_ONLY`).
	 */
	public get FliesForPathing(): boolean
	/** Whether the unit walks through trees (`MODIFIER_STATE_ALLOW_PATHING_THROUGH_TREES`). */
	public get PathsThroughTrees(): boolean
	/**
	 * Whether a modifier on the unit shows a shield round it (`Modifier.HasVisualShield`): Aphotic
	 * Shield, Pipe's barrier, Flame Guard while it has block left.
	 */
	public get HasVisualShield(): boolean
	/**
	 * Whether a modifier on the unit lifts it into the air as shown
	 * (`Modifier.ShouldDoFlyHeightVisual`): a flying courier, Tree Dance's perch.
	 */
	public get ShouldDoFlyHeightVisual(): boolean
	/**
	 * Share of a slow the unit resists, 0.25 for 25%: the highest unique slow resistance and each
	 * stacking one, every one resisting its share of what the others leave.
	 */
	public get SlowResistance(): number
	/**
	 * Same as `HasVisualShield`.
	 * @deprecated use HasVisualShield
	 */
	public get IsShield(): boolean
	/** Same as `ShouldDoFlyHeightVisual`. */
	public get IsFlyingVisually(): boolean
	/**
	 * Whether a cast at a point within 200 of the unit goes with no glide of the humanizer's
	 * cursor. Always false here; true for a `Fountain`.
	 */
	public get IsGloballyTargetable(): boolean
	/**
	 * Whether the unit joins an order given with Ctrl held to every unit the local player controls
	 * (`dota_player_multipler_orders`). True here; false for couriers and Techies' mines.
	 */
	public get ShouldUnifyOrders(): boolean
	/**
	 * The layout of a health bar split into `pips` segments on this screen, as the game lays it
	 * out: every length is the one at 768px of screen height scaled to the screen, a segment at
	 * most 8 of those wide and the bar at most 60, segments narrowing to share that but never
	 * under 4, the frame and the gap between segments 1, each rounded up. Couriers carry 2 (one
	 * per `AttackCountModifier.PipHealth`), wards 2.
	 * @example
	 * const bar = Unit.GetPipHealthBar(2)
	 * const corner = screenPoint.Subtract(bar.PositionCorrection)
	 */
	public static GetPipHealthBar(pips: number): IPipHealthBar
	/** The health bar's size on screen, a segmented bar's ({@link GetPipHealthBar}) included */
	public get HealthBarSize(): Vector2
	/** What takes the projected health bar point ({@link HealthBarOffset}) to the bar's top-left corner */
	public get HealthBarPositionCorrection(): Vector2
	/**
	 * The screen point `HealthBarOffset` above `origin` (the unit's position by default), on the
	 * pixel the game draws the health bar at, into `out`; `undefined` when it is off the screen.
	 * @example
	 * const anchor = new Vector2()
	 * if (enemy.HealthBarAnchor(enemy.Position, anchor) !== undefined) {
	 * 	const bar = enemy.GetHeroHealthBar(anchor)
	 * }
	 */
	public HealthBarAnchor(origin?: Vector3, out?: Vector2): Nullable<Vector2>
	/**
	 * {@link HealthBarAnchor} as a render anchor that follows the unit: what is painted relative to
	 * it (MenuSDK `Canvas.Anchor`) is placed when the frame is presented, on the pixel the game draws
	 * the bar at, so it stays on the bar while the camera and the unit move even on a frame whose
	 * script pass ran late. Subtract {@link HealthBarPositionCorrection} to stand on the bar's
	 * top-left corner. Kept for the unit's life and freed with it; the offset is re-read on access.
	 * A destroyed unit answers an anchor that is never defined, so what is pinned to it stays hidden.
	 * @example
	 * canvas.Anchor(unit.HealthBarRenderAnchor)
	 * canvas.Rect(unit.HealthBarPositionCorrection.Negate(), unit.HealthBarSize, { color })
	 */
	public get HealthBarRenderAnchor(): CRenderAnchor
	/**
	 * A render anchor on the unit's origin: what is painted relative to it (MenuSDK
	 * `Canvas.Anchor`) is placed where the unit stands when the frame is presented. One per unit,
	 * kept for its life: switch to a world anchor of your own rather than redefine it. It follows
	 * the unit from one present after the first read, so take it when the unit is first tracked.
	 * A destroyed unit's anchor is never defined.
	 * @example
	 * canvas.Anchor(unit.OriginRenderAnchor)
	 * canvas.Text("illusion", new Vector2(0, -20))
	 */
	public get OriginRenderAnchor(): CRenderAnchor
	/**
	 * The bar the game draws over a hero, or over a unit a player controls (a bear, a familiar, a
	 * brewling), standing on `anchor` ({@link HealthBarAnchor}): the frame, the health and mana
	 * rows, and for a hero the level box and the icon, with {@link IHeroHealthBar.Bounds} around
	 * them all. Laid out for the camera at its default distance.
	 * @example
	 * const anchor = hero.HealthBarAnchor()
	 * if (anchor !== undefined) {
	 * 	const bar = hero.GetHeroHealthBar(anchor)
	 * 	const beside = new Vector2(bar.Bounds.Right + 2, bar.Frame.y)
	 * }
	 */
	public GetHeroHealthBar(anchor: Vector2): IHeroHealthBar
	/**
	 * {@link GetHeroHealthBar} for a unit that is not there: a bar standing on `anchor`, with a mana
	 * row when `hasMana`, and the level box and the icon of a hero at `level`, none without it.
	 * @example
	 * const bar = Unit.LayHeroHealthBar(new Vector2(960, 540), true, 30)
	 */
	public static LayHeroHealthBar(anchor: Vector2, hasMana: boolean, level?: number): IHeroHealthBar
	/**
	 * The plain bar the game draws over a creep, a summon or another unit that is no hero, no
	 * building and counts no attacks, standing on `anchor` ({@link HealthBarAnchor}): the
	 * rectangle its sprites are stretched over, and what they show of it - the bar as it is seen
	 * ({@link ICreepHealthBar.Frame}) and its health row. 60 layout pixels wide, 80 for a unit
	 * whose `UnitType` carries `0x800`. Laid out for the camera at its default distance. With a
	 * zero `anchor` the rectangles are offsets from {@link HealthBarRenderAnchor}.
	 * @example
	 * const bar = spirit.GetCreepHealthBar(new Vector2())
	 * canvas.Anchor(spirit.HealthBarRenderAnchor)
	 * canvas.Text("12", new Vector2(bar.Frame.pos2.x + 4, bar.Frame.pos1.y))
	 */
	public GetCreepHealthBar(anchor: Vector2): ICreepHealthBar
	/**
	 * The modifier the unit's lifetime runs by (`Modifier.GivesLifetime`): `modifier_kill` of a
	 * summon, the modifier of an illusion, of a ward, of Eidolons. None for a unit that stays.
	 */
	public get LifetimeModifier(): Nullable<Modifier>
	/**
	 * The share of its lifetime the unit has left, 1 as it comes down to 0 as it goes
	 * (`MODIFIER_PROPERTY_LIFETIME_FRACTION`); 0 for a unit without a lifetime. The game shows it
	 * as a disc left of the health bar of an allied unit that is no hero ({@link LifetimeTimerRect}).
	 */
	public get LifetimeFraction(): number
	/**
	 * The square the game stretches the lifetime disc's sprites over for a bar standing on
	 * `anchor` ({@link HealthBarAnchor}): 12 layout pixels a side, its right edge on the left edge
	 * of the bar's rectangle and its top on the bar's - a plain bar's ({@link GetCreepHealthBar})
	 * or a segmented one's. The disc itself is 1/16 of the side in from every edge. With a zero
	 * `anchor` the square is an offset from {@link HealthBarRenderAnchor}.
	 */
	public LifetimeTimerRect(anchor: Vector2): Rectangle
	/**
	 * Segments of the health bar, as the game splits the bar of a unit that counts attacks
	 * (Nether Ward, Tombstone, couriers…); 0 for a plain bar.
	 */
	public get HealthBarPips(): number
	/**
	 * HP an attack of `attacker`'s takes off this unit when it counts attacks rather than damage
	 * (Nether Ward, Tombstone, couriers…); undefined when attacks deal damage to it.
	 * {@link GetAttackDamage} returns it for such a target.
	 */
	public GetAttackHitDamage(attacker: Unit): Nullable<number>
	/** The name of the hero's facet; always empty on a unit that is no `Hero`. */
	public get HeroFacet(): string
	/**
	 * Whether a modifier on the unit turns its mana costs into health costs: Huskar's Blood Magic,
	 * the Dark Carnival's Nothl Spear.
	 */
	public get IsConvertManaCostToHPCost(): boolean
	/**
	 * What a mana cost is multiplied by as the unit pays it in health, before its magic resistance
	 * (`Ability.GetHealthCost`); 0 for a unit that pays in mana.
	 */
	public get ManaCostToHPFactor(): number
	/**
	 * Whether a modifier on the unit avoids damage outright (`MODIFIER_PROPERTY_AVOID_DAMAGE`):
	 * Borrowed Time, Refraction. `GetAttackDamage` gives 0 on such a target.
	 */
	public get IsAvoidTotalDamage(): boolean
	/**
	 * Game time a state that keeps the unit where it stands (stun, root, nightmare, freeze) begins:
	 * now while the game shows one (`UnitPrediction.StateMask`), else the earliest an expected one
	 * lands (`ExpectState`); `Infinity` when none is on it or expected. A shot landing between this
	 * and `ImmobileUntil` finds it standing.
	 */
	public get ImmobileFrom(): number
	/** Game time the unit can move again; `now` while nothing holds it. */
	public get ImmobileUntil(): number
	/**
	 * Game time until which the unit lacks all of `capabilities`: for each, the latest end of the
	 * states that take it away, expected ones included (`StateUntil`), and for `Move` also of a
	 * push, pull or lift carrying it; the earliest of those. Now while it has any of them.
	 * @example
	 * if (enemy.LostUntil(EUnitCapability.Fight) > landsAt) {
	 * 	// still out of the fight when the next disable would land: chain it to the end instead
	 * }
	 */
	public LostUntil(capabilities: EUnitCapability): number
	/** Game time the unit can be hit again; the moment itself already counts. */
	public get InvulnerableUntil(): number
	/**
	 * Game time attacks land on the unit again: the later end of its attack immunity (Ghost Scepter)
	 * and its invulnerability; now while neither is on it. Magical attacks land through the first
	 * (`CanHitAttackImmune`).
	 */
	public get AttackImmuneUntil(): number
	/**
	 * The buff holding the unit in the air that a move order steers (`Modifier.SteerSpeed`), such
	 * as its own Wind Waker; `undefined` while there is none.
	 * @example
	 * const lift = hero.SteeredBy
	 * if (lift !== undefined) {
	 * 	const reach = lift.SteerSpeed * lift.RemainingTime
	 * }
	 */
	public get SteeredBy(): Nullable<Modifier>
	/** Game time magic damage lands on the unit again. */
	public get SpellImmuneUntil(): number
	/** Game time debuffs stick to the unit again: what Black King Bar and its kin grant. */
	public get DebuffImmuneUntil(): number
	/**
	 * The threats that reach this unit within `PredictionTuning.ThreatHorizon` along its
	 * predicted path and can affect it when they land, earliest first. Worked out once a tick and
	 * the same for every reader of that tick; a threat that comes or goes in between has it worked
	 * out again.
	 */
	public get Threats(): readonly Threat[]
	/**
	 * Game time the next attack animation can begin: after the backswing of the last attack, or
	 * after the attack in progress lands and its backswing runs.
	 */
	public get NextAttackTime(): number
	/**
	 * The damage type of the unit's attacks on `target`: magical where a modifier converts them
	 * (`IsMagicAttackDamage`), else physical.
	 */
	public AttackDamageType(target: Unit): DAMAGE_TYPES
	/**
	 * Path of the unit's picture, picked by its name:
	 * `panorama/images/heroes/npc_dota_hero_windrunner_png.vtex_c` for Windranger. `small` takes
	 * the icon of a hero, lane creep, courier or tower; `team` picks a courier's side.
	 */
	public TexturePath(small?: boolean, team?: Team): Nullable<string>
	/**
	 * Whether the unit takes no damage of `damageType` from `target`, the unit dealing it
	 * (`MODIFIER_PROPERTY_ABSOLUTE_NO_DAMAGE_PHYSICAL` and its magical and pure kin); true for a
	 * type that is none of those three.
	 */
	public IsAbsoluteNoDamage(damageType: DAMAGE_TYPES, target: Unit): boolean
	/**
	 * Whether the unit's attacks on `target` deal magical damage instead of physical: Muerta's
	 * Pierce the Veil.
	 */
	public IsMagicAttackDamage(target: Unit): boolean
	/**
	 * Whether the enemy team sees the unit: a known viewer of theirs has it in sight
	 * (`IsInEnemySight`), a modifier on it gives them its vision, or the game told that they
	 * caught sight of it within the last `seconds` (`IsVisibleForEnemiesLastTime`) - the one
	 * word on a viewer hidden from us, kept only that long since the game never tells when it
	 * looks away.
	 */
	public IsVisibleForEnemies(seconds?: number): boolean
	/**
	 * Share of magic damage the unit resists, 0.25 for 25%: `BaseMagicalResist` with its modifiers'
	 * (`UnitModifierManager.GetMagicResistance`).
	 * @param ignoreMagicResist Leaves out what spell immunity adds.
	 */
	public GetMagicalDamageResist(ignoreMagicResist?: boolean): number
	/**
	 * Move speed from `baseSpeed` with the unit's modifiers, within the game's limits
	 * (`UnitModifierManager.GetMoveSpeed`): `MoveSpeed` reads it with the defaults.
	 * @param isUnslowable Leaves the slows out.
	 */
	public GetMoveSpeedModifier(baseSpeed?: number, isUnslowable?: boolean): number
	/**
	 * The move speed the unit would have with `percentage` percent more, added to the bonuses it
	 * has and kept under its speed limit as the game does: what a buff not yet on it gives
	 * (`Ability.SpeedsUp`: Guardian Sprint, Phase Boots).
	 * @example
	 * const faster = hero.MoveSpeedWith(sprint.SpeedsUp(hero))
	 */
	public MoveSpeedWith(percentage: number): number
	/**
	 * The move speed the unit is expected to have at the game time `time`: the modifiers gone by
	 * then left out, fading ones as they will read (`UnitModifierManager.ReadAt`), and the changes
	 * on their way from their landing (`Prediction.IncomingSpeed`), a slow cut by its slow
	 * resistance: an Ethereal Blade in flight slows it once it lands. Its speed now for a time that
	 * has passed.
	 * @param percentage Percent more besides, as `MoveSpeedWith` takes it.
	 * @example
	 * // how fast the enemy runs once the Ethereal Blade flying at it has landed
	 * const slowed = enemy.MoveSpeedAt(lands + GameState.TickInterval)
	 */
	public MoveSpeedAt(time: number, percentage?: number): number
	/**
	 * How far this unit walks from the game time `from` to `to` at the speed it is expected to
	 * have meanwhile (`MoveSpeedAt`): a slow on its way cuts the walk from its landing, a buff
	 * running out from its end. `percentage` more of its speed besides, as `MoveSpeedWith` takes
	 * it. Only the walk: what holds or carries the unit meanwhile is the caller's to leave out. A
	 * time that has passed is walked at its speed now.
	 * @example
	 * // How far an enemy runs while an Ethereal Blade flies at it and the second after it lands.
	 * const run = enemy.WalkDistance(GameState.RawGameTime, lands + 1)
	 */
	public WalkDistance(from: number, to: number, percentage?: number): number
	/**
	 * Attack range from `baseAttackRange` with the unit's bonuses
	 * (`UnitModifierManager.GetAttackRange`), hulls left out; `GetAttackRange` adds them.
	 */
	public GetAttackRangeModifier(baseAttackRange?: number): number
	/**
	 * The cast range of a spell of `baseCastRange` with the unit's bonuses, as `Ability.CastRange`
	 * reads it: the whole range, not the bonus alone, and no less than 150 where `baseCastRange`
	 * is above 0 (`UnitModifierManager.GetCastRangeBonus`).
	 * @param ability The ability cast: a bonus its kind takes none of is left out.
	 */
	public GetCastRangeBonus(baseCastRange: number, ability?: Ability): number
	/**
	 * Attack speed from `baseAttackSpeed` with the unit's modifiers, within the game's limits
	 * (`UnitModifierManager.GetAttackSpeed`): `AttackSpeed` reads it with the default.
	 */
	public GetAttackSpeedModifier(baseAttackSpeed?: number): number
	/**
	 * Armor from `baseArmor` with agility's and the modifiers'
	 * (`UnitModifierManager.GetPhysicalArmor`): `Armor` reads it with the default.
	 */
	public GetPhysicalArmorModifier(baseArmor?: number): number
	/**
	 * What the unit's attack adds to the armor of `target` for that attack, negative for a cut
	 * such as Desolator's (`UnitModifierManager.GetPredictiveArmor`).
	 */
	public GetPredictiveArmorModifier(target: Unit): number
	/**
	 * The factor on the unit's armor against the attacks of `target`, while that armor is above 0: 1,
	 * less where an armor piercing on the unit counts for that attacker
	 * (`UnitModifierManager.GetPiercingArmor`).
	 */
	public GetPiercingArmorModifier(target: Unit): number
	/**
	 * Share of physical damage the unit's armor takes off, as `PhysicalDamageResist`, with
	 * `predictiveArmor` added to `Armor`.
	 * @param piercing The factor an armor piercing leaves of that armor while it is above 0
	 * (`GetPiercingArmorModifier`).
	 */
	public GetPhysicalDamageResist(predictiveArmor?: number, piercing?: number): number
	/**
	 * The unit's own attack damage, before its modifiers. A swing rolls anywhere between the
	 * minimum and the maximum, so a decision that has to hold (a last hit, a deny, a kill) can be
	 * taken only on the minimum, and it is what this and every damage method here answer when no
	 * roll is named.
	 */
	public GetAttackDamageBase(damageValue?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * An attack of `baseDamage` on `target` with what the unit's modifiers add to it and its
	 * outgoing attack damage (`UnitModifierManager.GetPreAttackDamageBonus`). Without `baseDamage`,
	 * or with 0, only what they add over `AttackDamageMin`.
	 */
	public GetAttackDamageBonus(baseDamage?: number, target?: Unit): number
	/**
	 * The share of damage of `damageType` from `target` the unit takes by its modifiers' incoming
	 * damage (`UnitModifierManager.GetIncomingDamage`), 1 for all of it.
	 * @param rawDamage The blow's damage, for the modifiers that read it.
	 * @param breaks For a hit that breaks the unit first (`IModifierParams.Breaks`).
	 * @param isAttack For an attack's damage (`IModifierParams.IsAttack`).
	 */
	public GetEffectiveIncomingDamage(target: Unit, damageType: DAMAGE_TYPES, rawDamage?: number, breaks?: boolean, isAttack?: boolean): number
	/**
	 * The share of its damage on `target` the unit deals (`UnitModifierManager.GetOutgoingDamage`);
	 * `illusionShare` false: an illusion's share left out.
	 */
	public GetEffectiveOutgoingDamage(target: Unit, damageType: DAMAGE_TYPES, isAttack?: boolean, illusionShare?: boolean): number
	/**
	 * Vision range from `baseVision` with the unit's modifiers, at night when `isNight` and by day
	 * otherwise; at least 200 when above 0.
	 * @param ignoreFixedVision Leaves out a fixed vision a modifier sets.
	 */
	public GetTimeVisionModifier(baseVision: number, isNight: boolean, ignoreFixedVision?: boolean): number
	/**
	 * Seconds from the start of an attack begun `delay` seconds from now to its attack point, on a
	 * whole tick: the point of the attack animation in progress, else `AttackPoint` less what the
	 * last attack lost waiting for its tick (`AttackTimeLostToLastTick`). `nth` takes the attack
	 * that many swings later, each point shortened by the wait of the one before.
	 */
	public GetNextAttackPoint(delay: number, nth?: number): number
	/**
	 * Where the unit's attack projectile sets off: its attack attachment (`attach_attack1`, or
	 * `attach_attack2` for an activity other than `ACT_DOTA_ATTACK`) one tick before `attackPoint`
	 * into the animation played at `hasteFactor`, with the unit at `pos` turned by `ang`.
	 */
	public GetProjectileStartingPosition(activity: GameActivity, seqVariant: number, attackPoint: number, hasteFactor: number, pos: Vector3, ang: QAngle, scale?: number): Vector3
	/**
	 * Whether the unit can walk now: spawned, neither rooted, stunned nor ignoring move and attack
	 * orders, not invulnerable but as `ActsInvulnerable`, able to move (`HasMoveCapability`), and
	 * unless those checks are off, neither channeling nor in a cast (`IsInAbilityPhase`).
	 */
	public CanMove(checkChanneling?: boolean, checkAbilityPhase?: boolean): boolean
	/**
	 * Whether the unit can attack now: its attack ready (`IsAttackReady`) and not impaired
	 * (`IsAttackImpaired`), and unless those checks are off, neither channeling nor in a cast. With
	 * `target`, also the unit alive and spawned, and `target` alive, spawned, seen, neither
	 * invulnerable nor untargetable, hit through attack immunity (`CanHitAttackImmune`) and within
	 * `GetAttackRange(target, additionalRange)` unless `checkAttackRange` is false.
	 */
	public CanAttack(target?: Unit, checkChanneling?: boolean, checkAbilityPhase?: boolean, additionalRange?: number, checkAttackRange?: boolean): boolean
	/**
	 * Whether the unit's attacks can hit `target`: it is not attack immune, or they deal it magical
	 * damage (`IsMagicAttackDamage`).
	 */
	public CanHitAttackImmune(target: Unit): boolean
	/**
	 * Top-left corner of the unit's health bar on screen, from its position or `overridePosition`
	 * raised by `HealthBarOffset` unless `useHpBarOffset` is false; 5 pixels lower while a shield
	 * shows (`HasVisualShield`). `undefined` off the screen.
	 * @deprecated - use custom logic in script
	 */
	public HealthBarPosition(useHpBarOffset?: boolean, overridePosition?: Vector3): Nullable<Vector2>
	/**
	 * The unit's attack range with its bonuses (`GetAttackRangeModifier`) plus `additional` and,
	 * unless `includeHull` is false, its hull and `target`'s: a unit's `HullRadius`, another
	 * entity's `RingRadius`.
	 */
	public GetAttackRange(target?: Entity, additional?: number, includeHull?: boolean): number
	/**
	 * What the unit's blocks and shields take off a blow of `damage` of `damageType` from `source`,
	 * a block taking a player's damage only (Living Armor) any source's when it is not given;
	 * `isRaw` for those taken before its resistances (Infused Raindrop).
	 */
	public GetDamageBlock(damage: number, damageType: DAMAGE_TYPES, isRaw?: boolean, source?: Unit): number
	/**
	 * The physical damage the unit's shields take off a blow before anything else. A melee hero
	 * blocks the game mode's innate amount on a share of the blows only, so `damageValue` decides
	 * how much of it counts: all of it for the minimum roll, its chance for the average, none for
	 * the maximum - and an item's that comes on a chance (Vanguard) alike. `breaks` for an attack that
	 * breaks the unit first (`IModifierParams.Breaks`): Kraken Shell blocks none of it.
	 */
	public GetPassiveDamageBlock(damageType: DAMAGE_TYPES, damageValue?: ATTACK_DAMAGE_STRENGTH, breaks?: boolean, source?: Unit): number
	/**
	 * The share of the unit's attack damage that gets past `target`'s resistance: 1 less its magic
	 * resistance for a magical attack (unless `ignoreMagicAttack`), 0 on a ghost (`IsEthereal`),
	 * else 1 less what its armor resists, with the attack's armor cut
	 * (`GetPredictiveArmorModifier`) and `predictiveArmor` added, and what its armor piercing
	 * (`GetPiercingArmorModifier`) leaves of the armor.
	 */
	public GetEffectiveDamageResist(target: Unit, ignoreMagicAttack?: boolean, predictiveArmor?: number): number
	/**
	 * The factor the unit's modifiers put on the attacks of `target` on it: with `isRaw`, the one
	 * on their raw damage (`PREATTACK_RAW_INCOMING_DAMAGE_PERCENTAGE`); else the pre-attack and
	 * proc incoming damage percentages together.
	 */
	public GetIncomingAttackDamage(target: Unit, isRaw: boolean): number
	/**
	 * The unit's attack damage on `target` at the roll `damageValueType`, the lowest by default,
	 * with what its modifiers add (`GetAttackDamageBonus`), times `critMulDamage` unless its crits
	 * are suppressed: before anything `target` takes off.
	 */
	public GetRawAttackDamage(target: Unit, damageValueType?: ATTACK_DAMAGE_STRENGTH, critMulDamage?: number): number
	/**
	 * The damage of `damageType` the procs of the unit's attack on `target` add, read from the
	 * attack's base damage `rawDamageBase`: past `target`'s blocks, its incoming damage and, of
	 * magical damage, its magic resistance; amplified as spells are when the attack is magical.
	 * @param bonus Damage of that type the attack deals on top, which no modifier of the unit gives yet.
	 */
	public GetAttackDamageTypeResist(target: Unit, damageType: DAMAGE_TYPES, rawDamageBase: number, bonus?: number): number
	/**
	 * The pure damage the procs of the unit's attack on `target` add, `bonus` more with them
	 * (`GetAttackDamageTypeResist`).
	 */
	public GetAttackDamagePure(target: Unit, rawDamageBase: number, bonus?: number): number
	/**
	 * The magical damage the procs of the unit's attack on `target` add
	 * (`GetAttackDamageTypeResist`).
	 */
	public GetAttackDamageMagic(target: Unit, rawDamageBase: number): number
	/**
	 * The damage one attack of this unit takes off `target`: the roll `damageValue` names, the
	 * bonuses its modifiers add, the block the target's shields hold back and the target's armor,
	 * resistances and amplifications. The roll is the minimum by default, which is what a last
	 * hit is decided on; the maximum is the other end of the same swing, never what it deals.
	 * @param pureBonus Pure damage the attack deals on top, which no modifier of the unit gives yet.
	 * @example
	 * const landsAt = GameState.RawGameTime + hero.GetAttackLandingTime(creep)
	 * if (creep.HealthAt(landsAt, hero) <= hero.GetAttackDamage(creep)) {
	 * 	hero.AttackTarget(creep)
	 * }
	 */
	public GetAttackDamage(target: Unit, damageValue?: ATTACK_DAMAGE_STRENGTH, overrideRawDamage?: number, damageType?: DAMAGE_TYPES, predictedArmor?: number, canDamageBlockMelee?: boolean, pureBonus?: number): number
	/**
	 * The share of damage of `damageType` from `source` the unit takes: of physical damage the
	 * source's crit and the armor, then the unit's incoming and the source's outgoing damage
	 * (`illusionShare` false: an illusion's share left out).
	 */
	public GetDamageAmplification(source: Unit, damageType: DAMAGE_TYPES, predictiveArmor?: number, ignoreMagicResist?: boolean, ignoreMagicAttack?: boolean, rawDamage?: number, breaks?: boolean, isAttack?: boolean, illusionShare?: boolean): number
	/**
	 * Whether the unit's next attack on `target` breaks its passives before it lands: it ends
	 * Silver Edge's Shadow Walk (`modifier_item_silver_edge_windwalk`) on an enemy that is not a
	 * building, and the hit already misses what the Break turns off.
	 */
	public AttackBreaks(target: Unit): boolean
	/** The point `movespeed` × `delay` ahead of the unit along its facing (`InFront`). */
	public VelocityWaypoint(delay: number, movespeed?: number): Vector3
	/**
	 * The first of `Items`, then of the backpack with `includeBackpack`, named `name` or, for a
	 * RegExp, whose name it matches (`Inventory.GetItemByName`).
	 */
	public GetItemByName(name: string | RegExp, includeBackpack?: boolean): Nullable<Item>
	/**
	 * The first of `Items`, then of the backpack with `includeBackpack`, that is a `class_`
	 * (`Inventory.GetItemByClass`).
	 */
	public GetItemByClass<T extends Item>(class_: Constructor<T>, includeBackpack?: boolean): Nullable<T>
	/** Whether `GetItemByName` finds an item for `name` and `includeBackpack`. */
	public HasItemInInventory(name: string | RegExp, includeBackpack?: boolean): boolean
	/**
	 * Whether `AttackCapabilities` has any bit of `flag`; with the default, whether the unit
	 * attacks at all, in melee or at range.
	 */
	public HasAttackCapability(flag?: DOTAUnitAttackCapability): boolean
	/**
	 * Whether the unit's unit data gives it any move capability in `flag`, or for
	 * `DOTA_UNIT_CAP_MOVE_FLY` a modifier makes it fly (`MODIFIER_STATE_FLYING`, or for pathing
	 * only); with the default, whether it moves at all.
	 */
	public HasMoveCapability(flag?: DOTAUnitMoveCapability): boolean
	/** Whether `flag` is among the unit's states (`UnitStateMask`). */
	public IsUnitStateFlagSet(flag: modifierstate): boolean
	/**
	 * Whether the player with the id `playerID` can control the unit
	 * (`IsControllableByPlayerMask`).
	 */
	public IsControllableByPlayer(playerID: number): boolean
	/**
	 * Distance from `Position` to `vec` or to an entity's position. With `fromCenterToCenter` and
	 * an entity, edge to edge despite the name (`IsInRange` reads it the other way): less this
	 * unit's `HullRadius` and, when `vec` is a unit, its own.
	 */
	public Distance(vec: Vector3 | Entity, fromCenterToCenter?: boolean): number
	/**
	 * As `Distance`, on the horizontal plane: with `fromCenterToCenter` and an entity, edge to
	 * edge despite the name, less this unit's `HullRadius` and, when `vec` is a unit, its own.
	 */
	public Distance2D(vec: Vector3 | Vector2 | Entity, fromCenterToCenter?: boolean): number
	/**
	 * The first of `Spells` named `name` or, for a RegExp, whose name it matches; `undefined` when
	 * none is.
	 */
	public GetAbilityByName(name: string | RegExp): Nullable<Ability>
	/** The first of `Spells` that is a `class_`; `undefined` when none is. */
	public GetAbilityByClass<T extends Ability>(class_: Constructor<T>): Nullable<T>
	/**
	 * The first of `Buffs` named `name`, looked up by name rather than through every buff.
	 * @example
	 * const haste = hero.GetBuffByName("modifier_rune_haste")
	 */
	public GetBuffByName(name: string): Nullable<Modifier>
	/** Whether one of `Buffs` is named `name`, looked up by name rather than through every buff. */
	public HasBuffByName(name: string): boolean
	/** The first of `Buffs` whose name `regex` matches; `undefined` when none does. */
	public GetBuffByRegexp(regex: RegExp): Nullable<Modifier>
	/** The first of `Buffs` that is a `class_`; `undefined` when none is. */
	public GetBuffByClass<T extends Modifier>(class_: Constructor<T>): Nullable<T>
	/**
	 * A buff on the unit named one of `names`, the names tried in their order (`GetBuffByName`);
	 * `undefined` when none is.
	 */
	public GetAnyBuffByNames(names: string[]): Nullable<Modifier>
	/** Whether one of `Buffs` is named one of `names`. */
	public HasAnyBuffByNames(names: string[]): boolean
	/**
	 * Whether `ent` is closer than `range` on the horizontal plane, edge to edge: `range` gets the
	 * unit's `HullRadius` and, for a unit `ent`, its own. With `fromCenterToCenter`, middle to
	 * middle.
	 */
	public IsInRange(ent: Vector3 | Entity, range: number, fromCenterToCenter?: boolean): boolean
	/**
	 * `TurnTime` for `angle` radians, or for the angle to a point (`GetAngle`, with
	 * `RotationDifference` added under `rotationDiff`).
	 * @deprecated
	 */
	public GetTurnTime(angle: number | Vector3, currentTurnRate?: boolean, rotationDiff?: boolean): number
	/**
	 * Seconds to turn to face `vec`: `TurnTime` for the angle to it (`FindRotationAngle`).
	 * @deprecated
	 */
	public GetRotationTime(vec: Vector3, currentTurnRate?: boolean): number
	/**
	 * Seconds to turn `angle` radians at 30 × `TurnRate` radians a second, without the game's turn
	 * acceleration; never below 0.
	 * @deprecated
	 */
	public TurnTime(angle: number, currentTurnRate?: boolean): number
	/**
	 * The unit's turn rate: `MovementTurnRate`, or with `currentTurnRate` false `BaseTurnRate`, 0.5
	 * when that is 0.
	 */
	public TurnRate(currentTurnRate?: boolean): number
	/**
	 * `yaw` turned toward `heading` the short way round, by no more than the unit turns in
	 * `seconds` at the rate {@link TurnTime} assumes: 30 × {@link TurnRate} radians a second,
	 * without the game's turn acceleration. Both in degrees, `yaw` from -180 up; the result lies in
	 * [0, 360).
	 * @example
	 * angles.y = courier.TurnYawToward(angles.y, position.GetAngleTo(next), Math.min(dt, 0.1))
	 */
	public TurnYawToward(yaw: number, heading: number, seconds: number): number
	/**
	 * Degrees the unit turns in `seconds` at the rate {@link TurnTime} assumes: 30 × {@link TurnRate}
	 * radians a second, without the game's turn acceleration - what a tick of turning covers once
	 * the unit turns at speed, for a tolerance of facing.
	 * @example
	 * const facing = Math.abs(Vector3.NormalizeAngle(yaw - heading)) <= hero.TurnDegrees(GameState.TickInterval)
	 */
	public TurnDegrees(seconds: number): number
	/**
	 * Seconds the unit needs to turn `angle` radians from its heading: to face a path only as
	 * far as walking needs when `movement`, all the way otherwise; `fromRest` ignores the unit's
	 * current yaw velocity (a fresh turn given after a delay or against its current turn).
	 */
	public TurnTimeForAngle(angle: number, movement: boolean, fromRest?: boolean): number
	/**
	 * Seconds, in whole ticks, the unit needs to turn toward `target` as the game turns it, from
	 * its turning now (`YawVelocity`): as far as a walk needs with `movement`, else as far as the
	 * game needs to let a cast go at that angle and distance; all the way with
	 * `directionalMovement`. `currentTurnRate` false turns at `BaseTurnRate`.
	 */
	public TurnTimeNew(target: Vector3, movement: boolean, directionalMovement?: boolean, currentTurnRate?: boolean): number
	/**
	 * Seconds the unit needs to turn until it faces `target` within `slack` degrees: for a spell
	 * sent the way the unit looks, with no turn of its own, which lands only that near the line,
	 * such as Pounce. The game lets a cast at a unit or a point go farther off (`TurnTimeNew`).
	 * @example
	 * const turn = slark.TurnTimeWithin(enemy.Position, 10)
	 */
	public TurnTimeWithin(target: Vector3, slack: number): number
	/**
	 * Whether `vec` lies ahead of the unit near the line it faces along: points stepped back from
	 * `vec` against `Forward`, `radius` apart over their distance, come within `radius` of the
	 * unit. Heights are left out.
	 */
	public IsInside(vec: Vector3, radius: number): boolean
	/** Whether the unit's `Mana` covers the `ManaCost` of `abil`. */
	public IsManaEnough(abil: Ability): boolean
	/**
	 * Whether a Linken's Sphere blocks a targeted spell `time` seconds from now: its own sphere ready
	 * by then, or the block an ally's sphere gave it still standing then.
	 */
	public HasLinkenAtTime(time?: number): boolean
	/**
	 * Pushes onto `ar` the activity modifiers the unit's state adds: `illusion`, `injured` at 25%
	 * health or less, `ultimate_scepter`, those of some modifiers on it (Unleash, Tree Dance,
	 * Firefly, Warcry), and the attack and move speed ones its unit data lists for its speeds now.
	 */
	public CalculateActivityModifiers(activity: GameActivity, ar: string[]): void
	/**
	 * As `Entity.GetAnimationID`, by default for the activity and sequence the server says the
	 * unit plays (`NetworkActivity`, `NetworkSequenceIndex`).
	 */
	public GetAnimationID(activity?: GameActivity, sequenceNum?: number, findBestMatch?: boolean): Nullable<number>
	/**
	 * The animation `GetAnimationID` picks, by default the one the server says the unit plays;
	 * `undefined` when it picks none.
	 */
	public GetAnimation(activity?: GameActivity, sequenceNum?: number, findBestMatch?: boolean): Nullable<AnimationData>
	/**
	 * As `Entity.GetAttachmentPosition`, by default for the unit as it stands: the animation its
	 * skeleton stands in (`PoseActivity`) at `PoseAnimationTime`, at `Position`, turned by
	 * `Angles`, at `ModelScale`.
	 */
	public GetAttachmentPosition(name: string, activity?: GameActivity, sequenceNum?: number, time?: number, pos?: Vector3, ang?: QAngle, scale?: number): Vector3
	/**
	 * The point `distance` from `start` along `direction`, or short of it the first point, sampled
	 * every half grid cell, in a cell the unit cannot cross: a movement blocker, or for a unit that
	 * does not fly one not walkable or a tree it does not path through. Backward for a negative
	 * `distance`; the full point while the grid is not loaded.
	 */
	public ExtendUntilWall(start: Vector3, direction: Vector3, distance: number): Vector3
	/**
	 * The share of its speed a projectile this unit fires keeps at `position`: Faceless Void's
	 * Distortion Field takes its share off an enemy attack projectile inside it, his Time Zone
	 * slows an enemy projectile and hurries his own. 1 where no field reaches the point, which
	 * is the usual answer.
	 */
	public ProjectileSpeedFactor(position: Vector3, isAttack: boolean): number
	/**
	 * Seconds a projectile of `source` flying at `speed` from `from` needs to reach this unit at
	 * `to`, its position by default: whole ticks, landing on the first tick from which the rest of
	 * its way fits into one more step. The way, height and all, ends where its run over the ground
	 * comes within `ProjectileCollisionSize`; 0 from inside it. A field that changes projectile
	 * speed (`ProjectileSpeedFactor`) counts over the stretch it covers; `Infinity` when it leaves
	 * no speed, and for a projectile that has none.
	 * @example
	 * const flight = creep.ProjectileFlightTime(hero, hero.Position, hero.AttackProjectileSpeed)
	 */
	public ProjectileFlightTime(source: Unit, from: Vector3, speed: number, isAttack?: boolean, to?: Vector3): number
	/**
	 * Seconds a projectile of `source` at `speed`, launched at `from` in `after` seconds, needs
	 * to reach this unit while it keeps moving: the flight is solved against where this unit
	 * will be when the projectile arrives, since a projectile follows its target - one walking
	 * in is reached sooner than the shot was aimed and one walking away later. It walks for `walks`
	 * seconds from now and stands from then on: split by Manta there, the projectile flies on to
	 * where it stood. `ProjectileFlightTime` answers the same for a point that does not move.
	 * @example
	 * const flight = creep.ProjectileArrivalTime(hero, hero.Position, hero.AttackProjectileSpeed)
	 */
	public ProjectileArrivalTime(source: Unit, from: Vector3, speed: number, isAttack?: boolean, after?: number, walks?: number): number
	/**
	 * Where this unit is expected to be `delay` seconds from now: exact for a known motion or an
	 * own move order, walked along the heading around obstacles otherwise.
	 * @example
	 * const ahead = enemy.PredictPosition(0.6)
	 * if (ahead.Confidence >= EMovementConfidence.Straight) { ... }
	 */
	public PredictPosition(delay: number, options?: IMovementOptions, out?: MovementPrediction): MovementPrediction
	/** The route this unit is expected to walk over `duration` seconds, a point every `step` seconds. */
	public PredictPath(duration: number, step?: number, options?: IMovementOptions): Path
	/** Every cell this unit can reach within `delay` seconds, the turn it must make first included. */
	public PredictRegion(delay: number): ReachableRegion
	/**
	 * The farthest this unit can be at the game time `to` from where it is at `from`: carried by
	 * a motion, walking whenever nothing holds it, whichever way it likes.
	 * @example
	 * // How far a hero gets from where Cataclysm placed its strikes by the time they land.
	 * const reach = enemy.ReachBetween(lands - sunStrike.ActivationDelay, lands)
	 */
	public ReachBetween(from: number, to: number): number
	/**
	 * How far the motions this unit is in or expected to go through carry it from the game time
	 * `from` to `to`: a leap, a push, a pull; 0 while it only walks.
	 * @example
	 * // the way a leap under way takes the hero through Rupture's next quarter of a second
	 * const carried = hero.CarriedBetween(now, now + 0.25)
	 */
	public CarriedBetween(from: number, to: number): number
	/**
	 * The route this unit would walk to `to`, with its own hull, flight and collision state.
	 * @example
	 * const path = hero.FindPath(InputManager.CursorOnWorld)
	 */
	public FindPath(to: Vector3, options?: IPathOptions): Nullable<Path>
	/**
	 * Seconds of walking along the route to `to`, setting out now; `Infinity` without a route. A
	 * unit the map's currents speed (`PathSpeedMap`) walks with the full bonus while the route
	 * goes a current's way from its start, and the rest without any: the bonus it has now holds
	 * only while it does. The walk goes at the speed the unit is expected to have meanwhile
	 * (`WalkDistance`): a slow on its way to it, a haste running out, take their share from when
	 * they come.
	 */
	public TimeToReach(to: Vector3, options?: IPathOptions): number
	/**
	 * Records that this unit is expected to hold `state` until the game time `until`, as right
	 * after a disable was cast at it; `UnitStateMask` counts it until the server confirms it or
	 * the time passes.
	 * @example
	 * target.ExpectState(modifierstate.MODIFIER_STATE_STUNNED, GameState.RawGameTime + stun.GetAppliedDuration(target))
	 */
	public ExpectState(state: modifierstate, until: number, showsBy?: number): void
	/**
	 * Records that the unit is expected to be carried through `motion`, a push of one's own on its
	 * way (`Ability.MotionOn`): `PredictPosition` past its start follows it, after any motion the
	 * unit is in. The motion the game shows replaces it; one it does not show by
	 * `PredictionSDK.Tuning.ExpectationGrace` past its start is dropped.
	 * @example
	 * const push = blast.MotionOn(enemy, hero.Position, enemy.Position, landsAt)
	 * if (push !== undefined) {
	 * 	enemy.ExpectMotion(push)
	 * }
	 */
	public ExpectMotion(motion: Motion): void
	/** The unit is no longer expected to be carried through `motion`: the cast was cut. */
	public ForgetMotion(motion: Motion): void
	/**
	 * Game time the unit stops being in `state`: the later of the expected state and the
	 * modifiers observed to bring the networked one; `now` when it is not in the state,
	 * `Infinity` when nothing with a duration explains it.
	 */
	public StateUntil(state: modifierstate): number
	/**
	 * The unit a spell of `from` cast at this one, landing at game time `time`, goes to instead:
	 * Planar Pocket's Spirit Breaker for a spell of his enemy (`MODIFIER_PROPERTY_REDIRECT_SPELL`, the
	 * modifier's caster) - a cast a Linken's Sphere would take, an item's too
	 * (`Ability.TriggersSpellBlock`); none by default.
	 * @example
	 * const lands = !finger.TriggersSpellBlock || enemy.RedirectsAt(landsAt, hero) === undefined
	 */
	public RedirectsAt(time: number, from: Unit): Nullable<Unit>
	/**
	 * Whether a targeted spell landing at the game time `time` is taken off this unit: by a Linken's
	 * Sphere, or a modifier that takes it (`AbsorbsAt`) - Counterspell, Decoy. A Lotus Orb
	 * sends the spell back and lets it land (`LotusAt`): no block.
	 */
	public SpellBlockAt(time: number): boolean
	/**
	 * Whether a modifier standing at the game time `time` takes a targeted spell, declaring
	 * `MODIFIER_PROPERTY_ABSORB_SPELL`: Counterspell, which sends it back too, or Hoodwink's Decoy.
	 */
	public AbsorbsAt(time: number): boolean
	/**
	 * Whether a targeted spell landing at the game time `time` meets a Linken's Sphere: up then -
	 * one spell pops it, and the next one goes through.
	 */
	public LinkenAt(time: number): boolean
	/**
	 * Whether a targeted spell landing at the game time `time` is sent back by a Lotus Orb's shell
	 * or Anti-Mage's Counterspell standing then: every one is, until the shell ends - one landing
	 * in the tick it ends too (`ShellStandsAt`).
	 */
	public ReflectsAt(time: number): boolean
	/**
	 * Whether a Lotus Orb's shell stands at the game time `time`: it sends a targeted spell landing
	 * then back at its caster, the spell taking the unit all the same - unlike Counterspell, which
	 * blocks what it sends back (`ReflectsAt`): a shell that reflects
	 * (`MODIFIER_PROPERTY_REFLECT_SPELL`) and absorbs nothing (`MODIFIER_PROPERTY_ABSORB_SPELL`).
	 */
	public LotusAt(time: number): boolean
	/**
	 * Health at the game time `time`: regeneration and heals over time until then added
	 * (`HealOverTimeUntil`), none while its healing is off (`HealingDisabledUntil`) but a negative
	 * regeneration, and capped at the maximum; then the blows on their way that land by then and
	 * the damage over time due by then (`DamageOverTimeUntil`) taken off; never below 0.
	 * @param except A unit whose blows are left out: the one asking about its own attack.
	 * @param incoming The roll the blows and ticks count at, the lowest by default, which reads the
	 * health high while several are on their way; a last hit racing other units wants the average.
	 * @example
	 * const landsAt = GameState.RawGameTime + hero.GetAttackLandingTime(creep)
	 * const left = creep.HealthAt(landsAt, hero, ATTACK_DAMAGE_STRENGTH.DAMAGE_AVG)
	 * if (left > 0 && left <= hero.GetAttackDamage(creep)) {
	 * 	hero.AttackTarget(creep)
	 * }
	 */
	public HealthAt(time: number, except?: Unit, incoming?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * The next swings within `horizon` seconds of the units attacking this one, into `out` (cleared
	 * first): each that swung at it (`LastSwingTarget`) within two attack intervals without
	 * cancelling, at its rate, with the attacks launched beside each (`Modifier.AttackRepeatRule`),
	 * from when this unit may be hit (`AttackImmuneUntil`) and the attacker may attack. An unseen one
	 * whose blows keep landing swings an interval after its last. The swing in progress is in
	 * `IncomingDamage`, others and a channeling unit's in `FirstSwings`.
	 * @param strength The roll, the highest by default: damage as `GetSwingDamage` gives it, with
	 * the hits landing before counted.
	 * @returns `out`, each swing with its stun (`IncomingDamageEntry.Stuns`) and the soonest it may
	 * land (`IncomingDamageEntry.EarliestAt`, from `QuickestSwingPoint`).
	 * @example
	 * const harm = hero.NextSwings(1).reduce((sum, swing) => sum + swing.MaxDamage, 0)
	 */
	public NextSwings(horizon: number, strength?: ATTACK_DAMAGE_STRENGTH, out?: IncomingDamageEntry[]): IncomingDamageEntry[]
	/**
	 * The first blows within `horizon` seconds the enemies of this unit not attacking it may land,
	 * at the roll `strength` (the highest by default), into `out` (cleared first): for each alive, in
	 * sight or marked where it hides (`IsMarked`), able to hit it and not in `NextSwings`, one at the
	 * soonest it may land, any later time as likely, then the attacks launched beside it
	 * (`Modifier.AttackRepeatRule`). Its swing starts once its attack is ready, it is free to attack,
	 * this unit may be hit, and it has turned to it or walked into reach.
	 * @example
	 * const blows = hero.FirstSwings(1)
	 * const soonest = blows.reduce((at, blow) => Math.min(at, blow.LandsAt), Infinity)
	 */
	public FirstSwings(horizon: number, strength?: ATTACK_DAMAGE_STRENGTH, out?: IncomingDamageEntry[]): IncomingDamageEntry[]
	/**
	 * The damage the unit's own blows bring on it within `horizon` seconds, into `out` (cleared
	 * first): of the modifiers on it at each attack point it reaches (`Modifier.DamageOnOwnAttack`:
	 * Snakebite), and what the units it hits send back - as each attack of its lands, those on their
	 * way and the next at the unit it keeps swinging at (`Modifier.AttackAnswer`: Retaliate), and as
	 * its spells in flight and its damage over time do (`Modifier.DamageReturnedTo`: Blade Mail).
	 * What comes on a chance alone counts at the highest roll (`MaxDamage`), with its stun.
	 * @example
	 * const punished = hero.OwnAttackHits(1).reduce((sum, hit) => sum + hit.MaxDamage, 0)
	 */
	public OwnAttackHits(horizon: number, out?: IncomingDamageEntry[]): IncomingDamageEntry[]
	/**
	 * The unit this one keeps swinging at: alive, seen, swung at within two attack intervals, that
	 * swing not cancelled; none otherwise.
	 * @example
	 * const beside = luna.SwingTarget?.Distance2D(hero) ?? Infinity
	 */
	public get SwingTarget(): Nullable<Unit>
	/**
	 * Fraction of maximum health spent per attack at current magic resistance (Burning Spears).
	 * Fills `out`, cleared first, with release ticks over the next `horizon` seconds. A swing
	 * counts when its point reaches the next attack time within a tick; a cancelled one pays
	 * nothing. The cost may show a tick before release and leaves at least 1 HP. Returns 0 with no
	 * paying attack in that interval. An attack ability cast by hand (`LastSwingAbility`) pays for
	 * the swing that cast it alone: `out` holds that release, or nothing once it left.
	 */
	public OwnAttackCosts(horizon: number, out: number[]): number
	/**
	 * How much of its attack lifesteal a unit gets off one that is no hero: the server's own number,
	 * not in the game's data.
	 */
	public static readonly CreepLifesteal = 0.6
	/**
	 * How much of its spell lifesteal a unit gets off one that is no hero: the server's own number,
	 * not in the game's data.
	 */
	public static readonly CreepSpellLifesteal = 0.2
	/**
	 * Health `healed` (the unit itself by default) gets back for `damage` the unit has dealt
	 * `target`, by an attack or, given `ability`, by that: the lifesteal of all the unit's modifiers
	 * together, less off a creep, for itself alone, and what the modifiers on it and on the target
	 * (`Modifier.HealFromBlow`) and the ability (`Ability.HealFromBlow`) give, all at the
	 * `RestorationAmplification` of `healed`; none off a building or an ally. An ability that steals
	 * no health is not told apart.
	 * @example
	 * const back = hero.HealthStolen(enemy, hero.GetAttackDamage(enemy))
	 */
	public HealthStolen(target: Unit, damage: number, ability?: Ability, healed?: Unit): number
	/**
	 * Whether an attack of the unit that has dealt `target` that `damage` was a crit: more than its
	 * highest roll deals without one. A crit too low to stand out of the rolls is not told.
	 */
	public WasCrit(target: Unit, damage: number): boolean
	/** How much of its lifesteal a unit gets off `target`, by a `spell` or an attack: all off a hero. */
	public static LifestealOff(target: Unit, spell?: boolean): number
	/**
	 * Fraction of maximum health the unit pays for the attack its last swing let go of, at its
	 * magic resistance now (`Modifier.AttackHealthCost`): Burning Spears, on autocast or cast by
	 * hand; 0 for a free one. The game sends no `entity_hurt` for it.
	 * @example
	 * EventsSDK.on("AttackEnded", (unit, isCancelled) => {
	 * 	const paid = isCancelled ? 0 : unit.LastAttackCost * unit.MaxHP
	 * })
	 */
	public get LastAttackCost(): number
	/**
	 * Game time of the tick an attack due at `due` leaves in, its attack point `point` seconds: the
	 * server begins the swing in the first tick the point fits ahead of `due`, and the attack
	 * leaves in the first tick past that point. `LastAttackTime` plus `SecondsPerAttack` is the
	 * next one's `due`.
	 */
	public static AttackLeavesAt(due: number, point: number): number
	/**
	 * Game times the attacks on this unit land within `horizon` seconds, in order, into `out`,
	 * cleared first: those on their way (`IncomingDamage`) and the next swings (`NextSwings`).
	 */
	public HitsLanding(horizon: number, out?: number[]): number[]
	/**
	 * The blows on this unit within `horizon` seconds that something sets off, into `out`, cleared
	 * first: those of the enemies around it (`Modifier.TriggeredBlows`: Counter Helix's spins as the
	 * hits on Axe count down), of the modifiers on it (`Modifier.BlowsOnBearer`), of the
	 * projectiles that go on to it from the unit they fly at (`Ability.OnwardBlows`: Splinter Blast)
	 * and of the effects that jump between units (`Ability.JumpBlows`: Chain Frost).
	 * @example
	 * const spins = hero.TriggeredBlows(1).reduce((sum, blow) => sum + blow.MaxDamage, 0)
	 */
	public TriggeredBlows(horizon: number, out?: IncomingDamageEntry[]): IncomingDamageEntry[]
	/**
	 * Every hurt on its way to the unit within `horizon` seconds at the highest roll, into `out`
	 * (cleared first) in landing order: attacks, projectiles, spells nothing answers, ticks of damage
	 * over time (`DamageHits.Apart`), what its own blows bring on it and what enemies are set off to
	 * deal. What `Modifier.BlowsOnBearer` adds is left out, and so are the blows of
	 * `Modifier.TriggeredBlows` when one of them asks. A reader that skips reflected damage checks
	 * `IncomingDamageEntry.Reflected`.
	 * @example
	 * const hurts = target.HurtsAhead(1, this.hurts)
	 */
	public HurtsAhead(horizon: number, out?: IncomingDamageEntry[]): IncomingDamageEntry[]
	/**
	 * The stretches within `horizon` seconds the modifiers on the unit will hold it for later than now,
	 * into `out` (cleared first): Malefice's stuns yet to come (`Modifier.HoldsAhead`). The holds are
	 * good until the next reading.
	 * @example
	 * const stunned = hero.HoldsAhead(2).some(hold => (hold.States & stun) !== 0n)
	 */
	public HoldsAhead(horizon: number, out?: IHoldAhead[]): IHoldAhead[]
	/**
	 * The blows this unit's cleave deals `victim` within `horizon` seconds, added to `out`: one at
	 * each point of its melee swings at another enemy (`OwnSwingPoints`) while `victim` stands in
	 * the cleave, physical, through its shields - `percent` of what its attack takes off `victim`, a
	 * bonus it has only against the unit it swings at (Quelling Blade's at a creep) left out. A swing
	 * not begun may land sooner (`IncomingDamageEntry.EarliestAt`); one past its point is due now
	 * until its attack is out (`LastAttackTime`). None from an illusion or at a building.
	 * @param inflictor The ability the game names for the cleave.
	 * @param startWidth The cleave's reach to each side at this unit, `endWidth` that `distance`
	 * ahead of it toward the unit it swings at (`CleaveReaches`).
	 * @param swings How many of its swings from now cleave: 1 for a cleave its next attack spends.
	 * @param from Game time from which a swing it begins cleaves: a cooldown's end.
	 * @param beside The cleave's reach round the unit it swings at too, 0 for none.
	 * @example
	 * sven.CleaveBlows(hero, 1, out, greatCleave, 90, 150, 360, 700)
	 */
	public CleaveBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[], inflictor: Ability, percent: number, startWidth: number, endWidth: number, distance: number, swings?: number, from?: number, beside?: number): void
	/**
	 * The blows this unit's attacks deal `victim` beside the one they are at (`SwingTarget`) within
	 * `horizon` seconds, added to `out` by `rule`: one as each lands - those on their way, the swing in
	 * progress, the next. The caller has checked `victim` stands where they reach. A physical one is
	 * the share of what the attack takes off `victim`, another of the attack's damage with its crit,
	 * through `victim`'s resistance to it. A melee cleave is `CleaveBlows`.
	 * @example
	 * owner.SplashBlows(victim, horizon, out, { Inflictor: ability, Percent: this.cachedSpill })
	 */
	public SplashBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[], rule: ISplashRule): void
	/**
	 * Notes a swing this unit began now at the unit with the index `target`, its attack point played
	 * in `point` seconds (the animation's cast point; 0 unknown): `LastSwingTarget`,
	 * `LastSwingStart`, `LastSwingPoint`, and the quickest one `QuickestSwingPoint` reads. `cast` is
	 * the attack ability the swing casts, when an order cast it (`LastSwingAbility`).
	 */
	public SwingBegan(target: number, point: number, cast?: Ability): void
	/**
	 * Notes a blow of this unit's that landed on `target` now with the unit unseen, no swing of it
	 * shown: the swing counts as begun its attack point and its projectile's flight ago, and
	 * `NextSwings` foresees its next ones while such blows keep landing.
	 */
	public SwingLanded(target: Unit): void
	/**
	 * Notes that an attack of this unit left at `target` now: a melee blow landed, a projectile thrown.
	 * It proves a swing this client read as cancelled or as one at nobody, begun its attack point ago,
	 * and one never shown: the last known landed unseen, `LastAttackTime` tells of a later attack, or
	 * the unit's activity is an attack's. `NextSwings` foresees the next ones again. Whether it told of
	 * anything not known.
	 */
	public SwingProved(target: Unit): boolean
	/**
	 * Seconds its quickest swing takes to its attack point at its haste now - its attack animations
	 * differ, a swing not begun plays any of them, each its point shortened by the haste
	 * (`AttackHasteFactor`): the soonest its next blow may land (`IncomingDamageEntry.EarliestAt`);
	 * its `AttackPoint` before it swung.
	 */
	public get QuickestSwingPoint(): number
	/**
	 * What the unit's attack takes off `target` at the roll `strength`, its chance procs
	 * (`Modifier.SwingProc`) as the roll goes: at the highest each comes, the largest crit; at the
	 * average each weighed by its chance; at the lowest the sure ones. With it, what the target's modifiers
	 * add to each hit (`AddedToBlowOf`).
	 * @param hitsAhead Its hits on `target` landing before this one: procs that count hits read
	 * their count that many on (`IModifierParams.HitsAhead`).
	 * @param started For a swing begun: a crit its animation shows is in already.
	 * @param shielded False leaves the target's shields out (`UnitModifierManager.Unshielded`), for
	 * a reckoning that spends them blow by blow (`ShieldLedger`).
	 * @param startsAt Game time a swing not begun starts, for what rides it once off cooldown
	 * (Hammer of Purity); 0 for unknown. A begun one's is `LastSwingStart`.
	 * @example
	 * const third = ursa.GetSwingDamage(hero, ATTACK_DAMAGE_STRENGTH.DAMAGE_MAX, 2)
	 */
	public GetSwingDamage(target: Unit, strength: ATTACK_DAMAGE_STRENGTH, hitsAhead: number, started?: boolean, shielded?: boolean, startsAt?: number): number
	/**
	 * The modifier on the unit that launches another attack after each one it launches at `target`
	 * (`Modifier.AttackRepeatRule`): Double Trouble's. `NextSwings`, `FirstSwings` and the blows on
	 * their way (`IncomingDamage.Repeat`) count what it launches; none for most units.
	 * @example
	 * const twice = jakiro.AttackRepeater(hero) !== undefined
	 */
	public AttackRepeater(target: Unit): Nullable<Modifier>
	/**
	 * How far past its attack range this unit may begin a swing now, casting an attack ability by
	 * hand (`Modifier.SwingReach`): Hammer of Purity's; none for most units.
	 */
	public get SwingReach(): number
	/** Whether what this unit's attacks deal or bring depends on its hits so far (`Modifier.CountsHits`). */
	public get CountsHits(): boolean
	/**
	 * Seconds this unit's attack stuns `target` for as it lands, `hitsAhead` of its hits on it
	 * landing before, starting at the game time `startsAt` (0 for unknown): its longest bash
	 * (`Modifier.SwingStun`) as the target takes it (`GetDebuffDurationFactor`); 0 for none.
	 */
	public SwingStun(target: Unit, hitsAhead?: number, startsAt?: number): number
	/**
	 * The attacks on their way to this unit from the one with the index `source`
	 * (`IncomingDamage`): the hits of it landing before its next swing's.
	 */
	public AttacksOnWayFrom(source: number): number
	/**
	 * The enemies that may join those attacking the unit within `within` seconds, into `out`
	 * (cleared first): moving, alive, seen, with an attack, out of their attack reach of it and not
	 * in `NextSwings`, whose walk brings them into that reach at the moment the two, going on as
	 * they go now, come nearest (`PredictPosition` then).
	 * @example
	 * const nobodyComing = hero.ClosingIn(1).length === 0
	 */
	public ClosingIn(within: number, out?: Unit[]): Unit[]
	/**
	 * The least health the unit can come to from now on: every blow on its way but `except`'s and
	 * all the damage over time on it taken off at the roll `incoming`, regeneration and heals left
	 * out (`HealthAt`). 0 while its regeneration is negative.
	 * @example
	 * const unkillable = enemy.LeastHealth(hero) - enemy.KillThresholdAt(now) > mostDamage
	 */
	public LeastHealth(except?: Unit, incoming?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * The first game time within `horizon` seconds the unit's health runs out, tick by tick, by the
	 * blows on their way and the damage over time on it at the highest roll, its regeneration and
	 * heals over time added (none of them, nor `rescue`'s heal, while its healing is off:
	 * `HealingDisabledUntil`); `Infinity` when it lives through. Its invulnerability now
	 * (`InvulnerableUntil`), its least health now (Shallow Grave) and what `rescue` brings and costs count.
	 * Gains are capped at its maximum health then, so a heal makes up what was taken before it.
	 * @example
	 * const dies = hero.DiesAt(3)
	 * const up = hero.ResponseTime(greaves)
	 * const heal = greaves.HealthGiven(hero)
	 * const saved = hero.DiesAt(3, { Heal: heal, HealAt: up }) === Infinity
	 */
	public DiesAt(horizon: number, rescue?: IRescue): number
	/**
	 * The capabilities this unit lacks now (`CapabilitiesLost`) that a dispel of strength `dispel`
	 * cast on it gives back: those every modifier on it taking them away lets that dispel take off
	 * (`Modifier.DispelledBy`) - a basic one a root, a silence, a mute; a stun only a strong one.
	 * None of them while another modifier it leaves keeps it.
	 * @example
	 * const freed = hero.DispelFrees(manta.DispelsCaster) // EUnitCapability.Move under Frostbite
	 */
	public DispelFrees(dispel: SPELL_DISPELLABLE_TYPES): EUnitCapability
	/**
	 * The damage over time a dispel of strength `dispel` landing at the game time `from` spares the
	 * unit: what the modifiers it takes off (`Modifier.DispelledBy`) would deal it after `from`, at
	 * the highest roll - nothing of a field's that lays its own anew while the unit stands in it.
	 * @example
	 * const spared = hero.DispelSpares(manta.DispelsCaster, hero.ResponseTime(manta))
	 */
	public DispelSpares(dispel: SPELL_DISPELLABLE_TYPES, from: number): number
	/**
	 * The health heals over time give the unit from now until the game time `time`, on top of
	 * `HPRegen`, which leaves them out: of each modifier on it while it lasts
	 * (`Modifier.HealPerSecond`: Cold Embrace, Living Armor) and of those that heal the units
	 * around their parents (`Modifier.HealersAround`: Nature's Attendants) - none of it while the
	 * unit's healing is off (`HealingDisabledUntil`), at its `HealAmplification` and the casters'
	 * `HealingGiven` now.
	 */
	public HealOverTimeUntil(time: number): number
	/**
	 * Health regeneration a second the unit would have with `health` of `maxHealth` and `strength` -
	 * as it stands by default: the game's now (`HPRegen`) with what its strength gives
	 * (`HealthRegenPerStrength`) and what its modifiers give by its health and strength
	 * (`Modifier.HealthRegenWith`: Berserker's Blood) moved there, at its
	 * `RestorationAmplification` now.
	 * @example
	 * const atLow = huskar.HealthRegenAt(100) // Berserker's Blood near its full
	 */
	public HealthRegenAt(health: number, maxHealth?: number, strength?: number): number
	/**
	 * The share of a magic blow's damage the unit would take with `health` of `maxHealth` against
	 * what it takes now: its modifiers' resistance by its health (`Modifier.MagicResistWith`:
	 * Berserker's Blood) moved there, each multiplying what gets through as the game stacks them.
	 * @example
	 * const later = spellDamage * huskar.MagicTakenAt(600)
	 */
	public MagicTakenAt(health: number, maxHealth?: number): number
	/**
	 * The damage the damage over time on the unit deals it from now until the game time `time`: the
	 * ticks due by then of the modifiers that keep damaging it (`Modifier.DamageUntil`: Urn,
	 * Frostbite), of the units around that do (`Modifier.DamagersAround`: Death Ward) and of the
	 * fields it stands in whose ticks no debuff on it carries (`ThreatStore.Fields`: Scorched
	 * Earth, Firestorm, Shrapnel; one field of an ability at a time), through its shields in turn
	 * (`ShieldLedger`). It counts the rum's hangover, which never kills (`SpareDamageUntil`).
	 * @param strength The roll, the lowest by default: what surely lands.
	 * @param type Only damage of this type, when given.
	 * @param pool Shields to spend, as other blows left them; the unit's own when not given.
	 * @param hits Takes each tick counted, as they come; `DamageOverTimeHits` gives them in order.
	 */
	public DamageOverTimeUntil(time: number, strength?: ATTACK_DAMAGE_STRENGTH, type?: DAMAGE_TYPES, pool?: ShieldLedger, hits?: DamageHits): number
	/**
	 * The ticks `DamageOverTimeUntil` sums, one by one into `out` (cleared first) in the order they
	 * land, each with its game time, its damage before and after what the unit takes off, its
	 * ability and its damage type (`DamageHits`). A tick meets the health and shields the ticks
	 * before it left, whichever modifier dealt them. Ticks that take health off as it is
	 * (`DamageTicks.Removal`: Slow Burn, Prophet's Pendulum, the rum's hangover) are left out. Into
	 * a list read `DamageHits.Apart` each tick meets the health the unit has now, and those go too.
	 * @param strength The roll, the lowest by default: the ticks that surely land.
	 * @param pool Shields to spend, as other blows left them; the unit's own when not given.
	 * @example
	 * // whether a burn takes the creep before the hero's attack lands
	 * const ticks = creep.DamageOverTimeHits(landsAt, ATTACK_DAMAGE_STRENGTH.DAMAGE_MAX, hits)
	 * let health = creep.HP
	 * for (let i = 0; i < ticks.Count && health > 0; i++) {
	 * 	health -= ticks.Dealt[i]
	 * }
	 */
	public DamageOverTimeHits(time: number, strength?: ATTACK_DAMAGE_STRENGTH, out?: DamageHits, pool?: ShieldLedger): DamageHits
	/**
	 * The part of `DamageOverTimeUntil` that never kills the unit (`Modifier.NeverKills`): the rum's
	 * hangover, which leaves it 1 health at least.
	 * @example
	 * // the hangover leaves the hero standing: only the rest may finish it
	 * const lethal = hero.DamageOverTimeUntil(time) - hero.SpareDamageUntil(time)
	 */
	public SpareDamageUntil(time: number, strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * Game time the last tick of the damage over time on the unit is due, of those
	 * `DamageOverTimeUntil` counts at the roll `strength` - the lowest by default
	 * (`Modifier.DamageEndsAt`): until when its health still falls by it. `-Infinity` while none is
	 * on it.
	 */
	public DamageOverTimeEndsAt(strength?: ATTACK_DAMAGE_STRENGTH): number
	/**
	 * The soonest game time after `from`, now by default, a tick of the damage over time on the
	 * unit may hurt it (`Modifier.NextDamageTickAt`); `Infinity` while none is on it.
	 * @example
	 * if (hero.NextDamageTickAt() > GameState.RawGameTime + toggle) {
	 * 	// no tick lands while Armlet turns
	 * }
	 */
	public NextDamageTickAt(from?: number): number
	/**
	 * Health at or below which a blow landing at the game time `time` kills the unit - Ice Blast's
	 * frostbite shattering it below `kill_pct` (`Modifier.KillThreshold`), which acts on the hits the
	 * unit takes (`MODIFIER_EVENT_ON_TAKEDAMAGE`); 0 by default.
	 * @example
	 * if (enemy.HealthAt(landsAt) - damage <= enemy.KillThresholdAt(landsAt)) {
	 * 	// the blow finishes it
	 * }
	 */
	public KillThresholdAt(time: number): number
	/**
	 * Health below which a hit landing at the game time `time` that the unit outlives sets off
	 * what keeps it alive from then on (`Modifier.SavesBelow`): Borrowed Time's passive, which acts
	 * on the hits the unit takes (`MODIFIER_EVENT_ON_TAKEDAMAGE`) - a blow that kills outright it
	 * does not stop; 0 for none.
	 * @example
	 * const wasted = left - firstBlow > 0 && left - firstBlow < enemy.SavedBelowAt(landsAt)
	 */
	public SavedBelowAt(time: number): number
	/**
	 * Damage the unit takes on top of a blow `source` deals it: the blows of the modifiers on it
	 * that answer each hit with one of their own (`Modifier.BlowAddedOn`), Liquid Ice's, through
	 * the unit's resistances. Each tick of damage over time and each swing (`GetSwingDamage`)
	 * counts it.
	 * @param inflictor The ability dealing the blow; none for an attack.
	 * @param context The health and shields the blow left, and the game time it lands; now without.
	 * @param hits Takes each blow added, named by its ability (`DamageHits.From`).
	 * @example
	 * const hit = jakiro.GetAttackDamage(hero) + hero.AddedToBlowOf(jakiro)
	 */
	public AddedToBlowOf(source: Unit, inflictor?: Ability, context?: IDamageContext, hits?: DamageHits): number
	/**
	 * Whether something keeps the unit alive through `damageType` landing at the game time
	 * `time`: Shallow Grave, Borrowed Time, False Promise, a ready Reincarnation or Aeon Disk, the
	 * ghost form of Ghost Scepter and Ethereal Blade against physical damage - of the modifiers that
	 * declare what the game saves a unit by (`DeathKeys`). Without `reincarnation` a reincarnation
	 * does not count (`Modifier.Reincarnates`): the death comes, and the unit stands up again.
	 */
	public PreventsDeathAt(time: number, damageType: DAMAGE_TYPES, reincarnation?: boolean): boolean
	/**
	 * Whether `damage` of `damageType` landing at the game time `time` brings the unit down on
	 * top of the blows already on their way, with nothing keeping it alive then. Those blows
	 * count at the roll `incoming`, the lowest by default.
	 */
	public IsKillableAt(time: number, damage: number, damageType?: DAMAGE_TYPES, attacker?: Unit, incoming?: ATTACK_DAMAGE_STRENGTH): boolean
	/**
	 * Plays `abilities` on this unit in order and tells whether they kill it: each cast waits
	 * for the one before it, lands by its own timeline, spends its mana from the budget of its
	 * owner by `ManaAt`, finds the shields and barriers as the blows before left them
	 * (`ShieldLedger`), and the health regenerates until every blow lands. An ability on
	 * cooldown, out of mana or unable to affect the target by then is left out of `Used`.
	 * @example
	 * const kill = enemy.SimulateKill([laguna, dragonSlave], { WithAttack: true })
	 * if (kill.Killable) {
	 * 	laguna.UseAbility(enemy)
	 * }
	 */
	public SimulateKill(abilities: readonly Ability[], options?: IKillSimulationOptions): IKillSimulation
	/**
	 * What `attackers` can do to the unit while a stun or a hex holds it until the game time
	 * `until`: each plays its damaging spells and items that are ready, in mana and in reach, with
	 * their damage over time due by then (`SimulateKill` at the average roll), then attacks for the
	 * time left. Each plays alone against the unit's full shields; `Survives` weighs the sum on top
	 * of the blows already on their way (`HealthAt`). Meant for a threat, not for every frame.
	 * @param attackers The enemy heroes alive, illusions left out, by default; any living enemy
	 * passed counts, a tower or a creep too.
	 * @example
	 * const until = threat.ImpactTime(hero, horizon) + stun.GetAppliedDuration(hero)
	 * const held = hero.HoldForecast(until)
	 * if (!held.Survives) {
	 * 	// the control that lands is deadly: answer it first
	 * }
	 */
	public HoldForecast(until: number, attackers?: readonly Unit[]): IHoldForecast
	/**
	 * Whether `response`, cast now at `at` (this unit by default), takes effect (`ResponseTime`)
	 * before `threat` lands on the unit, or takes hold of it ahead of its blow
	 * (`Threat.TakesFrom`): its order, turn, cast point and activation all fit.
	 */
	public CanResolve(threat: Threat, response: Ability, at?: Unit | Vector3): boolean
	/**
	 * Game time `response`, cast now at `at` (this unit by default), takes effect: its order's way
	 * to the server, the turn to `at`, its cast point and the delay of its states
	 * (`Ability.StateDelay`, its activation for most). The order is reckoned as an escape, ahead of
	 * a script's orders the humanizer holds, with no pause or reaction.
	 * @param at Where it is cast; an enemy for one that puts its states on its caster, such as
	 * Omnislash (`Ability.StatesTargetOf`).
	 * @param options How its cast is timed instead of as an escape of now.
	 * @example
	 * const lands = threat.ImpactTime(hero, PredictionSDK.Tuning.ThreatHorizon)
	 * const centred = hero.ResponseTime(manta) + manta.GetAppliedDuration(hero) / 2 >= lands
	 */
	public ResponseTime(response: Ability, at?: Unit | Vector3, options?: ICastTimelineOptions): number
	/**
	 * Game time `response`, cast now, takes the projectiles flying at this unit off it
	 * (`Ability.Disjoints`): as its cast ends, ahead of any delay of its states (Blur's fade) but
	 * after the dodge's own (`Ability.DisjointDelay`: Shadow Realm).
	 * @param options How its cast is timed instead of as an escape of now.
	 * @example
	 * const dodged = threat.DodgedAt(hero, hero.DodgeTime(blink))
	 */
	public DodgeTime(response: Ability, options?: ICastTimelineOptions): number
	/**
	 * The nearest spot no threat covers that the unit can walk to unharmed before the earliest of
	 * `threats` lands, with when the walk has to start: at its expected speed (`WalkDistance`), turn
	 * counted, half a grid cell clear of a threat's edge. It leaves at once a field it stands in
	 * (`Threat.Lingers`) and an area with no end the game tells. Failing that, the nearest none harms
	 * for `PredictionSDK.Tuning.ThreatHorizon` after it gets there, else the one harmed the latest,
	 * the walk due at once.
	 * @returns `undefined` with no such spot either, or when every threat is bound to the unit
	 * (`Threat.BoundTo`).
	 * @param threats `Threats` by default; leave out a field the unit is to stay in.
	 * @param speedUp A buff that quickens the unit (`Ability.SpeedsUp`: Phase Boots): the walk
	 * starts as its cast ends, ahead of its fade (`Ability.StateDelay`), at the speed it gives, its
	 * cast in `Escape.Travel`.
	 * @example
	 * const escape = hero.Escape()
	 * if (escape !== undefined && escape.Due) {
	 * 	hero.MoveTo(escape.Position)
	 * }
	 */
	public Escape(threats?: readonly Threat[], speedUp?: Ability): Nullable<Escape>
	/**
	 * Whether a walk set off now to `position` at the unit's speed still gets it clear: no threat
	 * harms it there from its arrival until `horizon` seconds from now, and none crosses the
	 * straight walk - the test `Escape` puts a spot to when none is clear of the threats' whole
	 * paths. A spot an escape took on an earlier tick holds while this does.
	 * @example
	 * if (!hero.StaysClear(spot)) {
	 * 	escape = hero.Escape()
	 * }
	 */
	public StaysClear(position: Vector3, horizon?: number): boolean
	/**
	 * The soonest way for the unit to come within `reach` of `goal` unharmed: round the threats on
	 * their way, by the edge of one until it is over, or past one still to come. With none, the
	 * soonest one at once through the fields that only hurt (`Threat.Lingers`) and out of them. It
	 * searches the grid as far as the unit walks in `horizon` seconds; ask for it every few ticks,
	 * not on each, and keep to it while `StaysClear` holds for `SafeRoute.Next`.
	 * @param goal Where to: the target to attack.
	 * @param reach How near to get, centre to centre: the attack range and both hulls.
	 * @param stay Seconds to stand there unharmed, such as `AttackPoint`, before leaving again.
	 * @returns The way to the nearest spot to the goal it gets to when it cannot come within reach;
	 * `undefined` with no such way either, which `Escape` answers.
	 * @example
	 * const route = hero.SafeRoute(boss.Position, reach, hero.AttackPoint)
	 * if (route?.Due) {
	 * 	hero.MoveTo(route.Next)
	 * }
	 */
	public SafeRoute(goal: Vector3, reach?: number, stay?: number, horizon?: number): Nullable<SafeRoute>
	/**
	 * Where a cast of `ability` that moves the unit (a blink, a push, a dash: `Ability.MotionOn`)
	 * sets it down clear of `threats` before the earliest it escapes lands, or has it clear on its
	 * way by then (Enchant Totem's long leap), with when to cast: a spot it can stand at that no
	 * threat covers, reached through none till its `Escape.Deadline`, out of reach of a cast at it
	 * still in its cast point, no nearer a seen enemy hero while another will do; each way round it
	 * within its cast range, at the cursor and at its double tap (`Ability.DoubleTapPoint`).
	 * @param threats `Threats` by default. A field the unit stands in (`Threat.Lingers`) sets no
	 * time to land by: it is left at once, `Escape.Impact` the game time the cast sets the unit
	 * down; leave out one the unit is to stay in. So is a field still to land (`Ability.LingersFor`)
	 * that no cast gets out of in time, the unit set down before anything else lands.
	 * @param turns False when orders are bound to the cursor: a cast along the facing goes the way
	 * the unit faces, one at a point only to its double tap or the cursor, and none that has to be
	 * aimed (`Ability.MovesTo`, `Ability.MovesOnto`).
	 * @param spot The nearest spot, the farthest, or the double tap first (`EEscapeSpot`); a cast
	 * at a point tries straight ahead first, needing no turn, unless it takes time on its way and is
	 * sooner clear another way.
	 * @returns The point to cast at (`Escape.Position`) or the unit, for a cast that goes at one
	 * (`Escape.Target`), with the dispatch, turn, cast point and motion in `Escape.Travel`.
	 * `undefined` for an ability that moves the unit nowhere, with no such spot, or with no threat
	 * it takes the unit out of. Out of all its `Threats` it is searched for once in the world as it
	 * stands (`SharedSDK.WorldVersion`).
	 * @example
	 * const escape = hero.BlinkEscape(blink, hero.Threats, true, EEscapeSpot.Home)
	 * if (escape !== undefined && escape.Due) {
	 * 	hero.CastPosition(blink, escape.Position)
	 * }
	 */
	public BlinkEscape(ability: Ability, threats?: readonly Threat[], turns?: boolean, spot?: EEscapeSpot): Nullable<Escape>
	/**
	 * Where a cast of `ability` takes this unit out of the reach of `spell` before the game time
	 * `lands` (`Ability.SoonestLandingOn`): a spot farther from the spell's caster than a cast at
	 * the unit reaches with its buffer (`Ability.BreakRangeOf`), or than the radius a cast at
	 * nothing takes (`Ability.ReachOf`). A cast that moves the spell's caster too (`Ability.MovesTo`,
	 * `Ability.MotionOn`) is measured from where it leaves him; with `parting` no other cast will
	 * do. `undefined` for a spell with no caster, or no such spot.
	 * @example
	 * const away = hero.BlinkOutOfReach(blink, hex, hex.SoonestLandingOn(hero))
	 * if (away !== undefined && away.Due) {
	 * 	hero.CastPosition(blink, away.Position)
	 * }
	 */
	public BlinkOutOfReach(ability: Ability, spell: Ability, lands: number, turns?: boolean, spot?: EEscapeSpot, parting?: boolean): Nullable<Escape>
	/**
	 * The units `ability` may be cast at from where this unit stands, with no walk to them - seen,
	 * alive, not this one, within its cast range and their hull: where a blink cast at a unit takes
	 * this one (`Ability.MovesOnto`). Refilled on each call.
	 * @example
	 * const creeps = hero.TargetsInReach(strike).filter(unit => unit.IsCreep)
	 */
	public TargetsInReach(ability: Ability): readonly Unit[]
	/** Mana at the game time `time` by the current regeneration, from none to the maximum. */
	public ManaAt(time: number): number
	/**
	 * Game time the unit can move without losing an attack: the attack point of the animation
	 * it is in, `now` while idle or in backswing.
	 */
	public get CanMoveAfterAttackAt(): number
	/** Seconds the cast point or channel in progress keeps the unit from starting another cast. */
	public get CastBusyTime(): number
	/**
	 * Seconds the cast point or channel in progress keeps the unit from starting a cast of
	 * `ability` at `target`. A channel that takes casts (`Ability.ChannelTakesCasts`) holds none,
	 * and no channel holds a cast that keeps it (`Ability.KeepsChannel`): Crystal Clone cast in
	 * Freezing Field goes at once, the channel going on.
	 * @param target The unit or the point the cast is aimed at; none for one in cast range.
	 */
	public CastBusyTimeFor(ability: Ability, target?: Entity | Vector3): number
	/**
	 * Seconds until the unit's next attack on `target` lands as an attack order now would play out:
	 * the attack in progress or the backswing left, input lag for a unit the local player controls,
	 * the walk into range along the grid, the turn and the next attack point; for a ranged unit
	 * with `includeProjectile`, the projectile's flight to where the target will be when it
	 * arrives (`ProjectileArrivalTime`).
	 * @param walks Seconds from now the target keeps walking before it stands; 0 has it stand where
	 * it is, the flight to a target that stops.
	 * @example
	 * const landsAt = GameState.RawGameTime + hero.GetAttackLandingTime(creep)
	 */
	public GetAttackLandingTime(target: Unit, includeProjectile?: boolean, walks?: number): number
	/**
	 * Where the unit is in `delay` seconds walking straight along its facing at `MoveSpeed`,
	 * stopped at the first wall (`ExtendUntilWall`) unless `useUntilWall` is false; `Position` for
	 * a unit not moving or no delay, unless `forceMovement`. `PredictPosition` follows paths and
	 * motions.
	 */
	public GetPredictionPosition(delay?: number, useUntilWall?: boolean, forceMovement?: boolean): Vector3
	/**
	 * Reads again what the unit's modifiers and items decide: `IsTrueSightedForEnemies`,
	 * `HasScepter`, `HasShard`, `CanBeHealed` and `HasModifierVisibleForEnemies`, emitting
	 * `TrueSightedChanged`, `HasScepterChanged`, `HasShardChanged` or `UnitVBEModifierChanged` for
	 * one that changed. The SDK calls it as modifiers and items come and go.
	 */
	public ChangeFieldsByEvents(): void
	/**
	 * Casts `ability` the way its behaviour asks: its autocast or toggle switched on when asked to
	 * check them, else at nothing, at the point of `target` or at `target` itself. The order it
	 * gave; none for an ability cast in none of these ways, and none for a cast at a unit with no
	 * unit given.
	 */
	public UseSmartAbility(ability: Ability, target?: Vector3 | Entity, checkAutoCast?: boolean, checkToggled?: boolean, queue?: boolean, showEffects?: boolean): Nullable<ExecuteOrder>
	/** Orders the unit to walk to `position`; `queue` queues it as Shift does. */
	public MoveTo(position: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/**
	 * Orders the unit to move to `target`, an entity or its index
	 * (`DOTA_UNIT_ORDER_MOVE_TO_TARGET`).
	 */
	public MoveToTarget(target: Entity | number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/**
	 * Orders the unit to walk to `target` and interact with it, as a right-click on a unit the game
	 * makes interactable does (`DOTA_UNIT_ORDER_INTERACT_WITH_TARGET`): a Dark Carnival outpost
	 * starts its channel so.
	 * @example
	 * hero.InteractWith(outpost)
	 */
	public InteractWith(target: Entity | number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to attack-move to `position` (`DOTA_UNIT_ORDER_ATTACK_MOVE`). */
	public AttackMove(position: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to attack `target`, an entity or its index. */
	public AttackTarget(target: Entity | number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to cast `ability` at `position`. */
	public CastPosition(ability: Ability, position: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to buy the item whose id is `itemID`. */
	public PurchaseItem(itemID: number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to cast `ability` at `target`, an entity or its index. */
	public CastTarget(ability: Ability, target: Entity | number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to cast `ability` at `tree`: a map tree, a temporary one, or its index. */
	public CastTargetTree(ability: Ability, tree: Tree | TempTree | number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to cast `ability`, one that takes no target. */
	public CastNoTarget(ability: Ability, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to toggle `ability` on or off. */
	public CastToggle(ability: Ability, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to toggle the alternate cast of `ability` (`CAST_TOGGLE_ALT`). */
	public CastAltToggle(ability: Ability, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to hold its position; `position` is sent with the order. */
	public HoldPosition(position: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to learn a level of `ability`. */
	public TrainAbility(ability: Ability): ExecuteOrder
	/**
	 * Orders the unit to drop `item` at the fountain (`DOTA_UNIT_ORDER_DROP_ITEM_AT_FOUNTAIN`);
	 * `slot` is sent as the order's target.
	 */
	public DropItemAtFountain(item: Item, queue?: boolean, showEffects?: boolean, slot?: DOTAScriptInventorySlot): ExecuteOrder
	/** Orders the unit to drop `item` on the ground at `position`. */
	public DropItem(item: Item, position: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to give `item` to `target`, an entity or its index. */
	public GiveItem(item: Item, target: Entity | number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to pick up `physicalItem`, an item lying on the ground or its index. */
	public PickupItem(physicalItem: PhysicalItem | number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to pick up `rune`, a rune or its index. */
	public PickupRune(rune: Rune | number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to sell `item`. */
	public SellItem(item: Item): ExecuteOrder
	/** Orders the unit to break `item` down into its parts. */
	public DisassembleItem(item: Item, queue?: boolean): ExecuteOrder
	/**
	 * Orders the unit to set the combine lock of `item` (`DOTA_UNIT_ORDER_SET_ITEM_COMBINE_LOCK`):
	 * `lock` is sent as its target, `true` as 1 and `false` as 0.
	 */
	public ItemSetCombineLock(item: Item, lock?: boolean | number, queue?: boolean): ExecuteOrder
	/** Orders the unit to take `item` out of the neutral item stash. */
	public TakeItemFromNeutralStash(item: Item): ExecuteOrder
	/** Orders the unit to move `item` to its inventory slot `slot`. */
	public MoveItem(item: Item, slot: DOTAScriptInventorySlot): ExecuteOrder
	/** Orders the unit to switch the autocast of `item`, an ability or item, on or off. */
	public CastToggleAuto(item: Ability, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Gives the unit `DOTA_UNIT_ORDER_STOP`, the order the game's stop command sends. */
	public OrderStop(queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to taunt (`DOTA_UNIT_ORDER_TAUNT`). */
	public UnitTaunt(queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to take `item` out of the stash (`EJECT_ITEM_FROM_STASH`). */
	public EjectItemFromStash(item: Item): ExecuteOrder
	/** Gives the unit the `DOTA_UNIT_ORDER_CAST_RUNE` order on `runeItem`, an item or its index. */
	public CastRune(runeItem: Item | number, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to ping `ability` to its team. */
	public PingAbility(ability: Ability): ExecuteOrder
	/** Orders the unit to walk toward `position` (`DOTA_UNIT_ORDER_MOVE_TO_DIRECTION`). */
	public MoveToDirection(position: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/** Orders the unit to patrol to `position`. */
	public Patrol(position: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/**
	 * Orders the direction of the vector-targeted `ability`: the point `direction` it aims at, and
	 * `target`, the unit it starts at, when there is one. `CastVectorTargetPosition` sends it with
	 * the cast.
	 */
	public VectorTargetPosition(ability: Ability, direction: Vector3, target?: Nullable<Entity | number>, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/**
	 * Casts the vector-targeted `ability` from `position` toward `direction`: the direction's
	 * order, then the cast's, which it returns. From a unit, an ability that targets units is cast
	 * at the unit (Dead Shot, Rebound), any other at the unit's point. The cast does not take the
	 * place of its own direction while both wait in the queue.
	 * @example
	 * hero.CastVectorTargetPosition(iceWall, enemy, enemy.Position.Extend2D(hero.Position, -300))
	 */
	public CastVectorTargetPosition(ability: Ability, position: Vector3 | Unit, direction: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/**
	 * Casts the vector-targeted `ability` at `tree` toward `direction`: the direction's order, then
	 * the cast at the tree, which it returns - Dead Shot struck off a tree.
	 * @example
	 * hero.CastVectorTargetTree(deadShot, tree, enemy.Position)
	 */
	public CastVectorTargetTree(ability: Ability, tree: Tree | TempTree, direction: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/**
	 * Orders the unit to lock `item` against combining, or to lift the lock with `state` false:
	 * `ItemSetCombineLock` with no queue.
	 */
	public ItemLock(item: Item, state?: boolean): ExecuteOrder
	/** Gives the unit the `DOTA_UNIT_ORDER_CONTINUE` order with `item`. */
	public OrderContinue(item: Item, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/**
	 * Gives the unit the `DOTA_UNIT_ORDER_VECTOR_TARGET_CANCELED` order, `position` sent with it.
	 */
	public VectorTargetCanceled(position: Vector3, queue?: boolean, showEffects?: boolean): ExecuteOrder
	/**
	 * Game time until which something on the unit keeps it from dying of any blow from the game time
	 * `from` on, now by default: Shallow Grave, Borrowed Time (`Modifier.PreventsDeath`); `from` when
	 * nothing does.
	 * @example
	 * const safe = hero.LeastHealthUntil() > GameState.RawGameTime + 1
	 */
	public LeastHealthUntil(from?: number): number
}
