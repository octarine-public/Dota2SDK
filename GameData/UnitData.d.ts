// AUTO-GENERATED - do not edit.
/** An ability a hero's facet brings, one entry of the facet's `Abilities` block. */
interface IFacetAbilityData {
	/** The ability's name, from `AbilityName`; empty without the key. */
	AbilityName: string
	/** The entry's `AbilityIndex`; -1 without the key. */
	AbilityIndex: number
	/** The ability this one replaces, from `ReplaceAbility`; empty without the key. */
	ReplaceAbility: string
	/** Whether the entry's `AutoLevelAbility` is `true` or `1`; false without the key. */
	AutoLevelAbility: boolean
}
/** One facet of a hero, as the `Facets` block of its data lists it (`UnitData.Facets`). */
interface IFacetData {
	/**
	 * The facet's key in the `Facets` block, `dragon_knight_fire_dragon` for one of Dragon
	 * Knight's: what `Hero.HeroFacet` gives.
	 */
	Name: string
	/**
	 * The entries of the facet's `Abilities` block whose key starts with `Ability`, in their order;
	 * empty without the block.
	 */
	Abilities: IFacetAbilityData[]
}
/**
 * The data of one unit type as the SDK reads it from the game's `scripts/npc/npc_heroes.txt` and
 * `npc_units.txt`, with their `_staging` and `_custom` files. A key a unit lacks is taken from the
 * unit it builds on (`BaseClass`, else `include_keys_from`); a default below is what a key missing
 * from both gives. A unit in the match holds its own in `Unit.UnitData`.
 */
declare class UnitData {
	/**
	 * Every unit's data by unit name (`npc_dota_hero_axe`), rebuilt from the game's files on each
	 * `ServerInfo` event, before `UnitAbilityDataUpdated` fires.
	 */
	public static globalStorage: Map<string, UnitData>
	/**
	 * The data of no unit, every member at its default: what `Unit.UnitData` holds while the unit's
	 * name is not in `globalStorage`.
	 */
	public static empty: UnitData
	/**
	 * The names in the game's hero and unit files in the order the SDK reads them, heroes first,
	 * but `npc_dota_hero_base` moved past the other heroes and followed by `UnitSchemaFixedUp`,
	 * which names no unit. Not sorted by name; rebuilt with `globalStorage`.
	 */
	public static unitNamesSorted: string[]
	/**
	 * Data of the unit the ability `abilityName` summons, as the unit's data names that ability
	 * (`UnitToAbilityMap`) - Death Ward's ward, a Serpent Ward: the first of them when it summons
	 * several kinds.
	 * @example
	 * const ward = UnitData.SummonedBy("witch_doctor_death_ward")
	 * const shotsPerSecond = ward !== undefined ? 1 / ward.BaseAttackTime : 0
	 */
	public static SummonedBy(abilityName: string): Nullable<UnitData>
	/**
	 * Whether the data of some unit, a hero, a creep or a summon, names the ability `name` as its
	 * own: in an ability slot, a facet's, or a key of its Ability Draft (`AbilityDraft...`). A toy
	 * a hero brings from the store (Dark Carnival's pie, a snowball) is named by none.
	 * @example
	 * const fromStore = !UnitData.NamesAbility("seasonal_dark_carnival_pie") // true
	 */
	public static NamesAbility(name: string): boolean
	/** The name at `index` in `unitNamesSorted`; `undefined` outside it. */
	public static GetUnitNameByNameIndex(index: number): Nullable<string>
	/**
	 * The hero ID the data of the unit named `name` gives (`HeroID`): 0 for a unit whose data has
	 * none, -1 for a name with no data.
	 */
	public static GetHeroID(name: string): number
	/** The data of the unit named `name`, or `undefined` when there is none. */
	public static GetUnitDataByName(name: string): Nullable<UnitData>
	/**
	 * The name of the first unit in `globalStorage` whose `HeroID` is `id`: `npc_dota_hero_axe` for
	 * 2. Empty when none has it; for 0 the first unit whose data gives no hero ID.
	 */
	public static GetHeroNameByID(id: number): string
	/**
	 * The primary attribute the data of the unit named `name` gives (`AttributePrimary`), before
	 * modifiers; `DOTA_ATTRIBUTE_INVALID` for a name with no data.
	 */
	public static GetHeroAttributePrimary(name: string): Attributes
	/** The hero's ID from its data's `HeroID`, 2 for Axe; 0 without the key. */
	public readonly HeroID: number
	/** Whether the data's `Enabled` is a number other than 0; false without the key. */
	public readonly HeroEnabled: boolean
	/** The model path from the data's `Model`; `models/dev/error.vmdl` without the key. */
	public readonly ModelName: string
	/**
	 * Turn rate from the data's `MovementTurnRate`, before modifiers (`Unit.BaseTurnRate`); 0
	 * without the key. `Unit.TurnDegrees` turns a unit 30 times its rate in radians a second.
	 */
	public readonly MovementTurnRate: number
	/**
	 * Move speed from the data's `MovementSpeed`; 0 without the key. A unit in the match moves
	 * from the base speed the game sends (`Unit.BaseMoveSpeed`).
	 */
	public readonly BaseMovementSpeed: number
	/** The data's `AttackAcquisitionRange`, a whole number; 0 without the key. */
	public readonly AttackAcquisitionRange: number
	/**
	 * Attack range from the data's `AttackRange`, a whole number; 0 without the key. A unit in the
	 * match attacks from the base range the game sends (`Unit.BaseAttackRange`).
	 */
	public readonly BaseAttackRange: number
	/**
	 * Base attack time from the data's `AttackRate`: seconds an attack takes at 100 attack speed
	 * (`UnitModifierManager.AttacksPerSecond`). 0 without the key.
	 */
	public readonly BaseAttackTime: number
	/**
	 * Attack speed from the data's `BaseAttackSpeed`, before agility and modifiers
	 * (`Unit.BaseAttackSpeed`); 0 without the key.
	 */
	public readonly BaseAttackSpeed: number
	/**
	 * Attack point from the data's `AttackAnimationPoint`, seconds at 100 attack speed:
	 * `Unit.AttackPoint` is it, with its modifiers, over the unit's haste. 0 without the key.
	 */
	public readonly AttackAnimationPoint: number
	/**
	 * Speed of the unit's attack projectile from the data's `ProjectileSpeed`, before modifiers
	 * (`Unit.AttackProjectileSpeed`); 0 without the key.
	 */
	public readonly ProjectileSpeed: number
	/**
	 * Attack type from the data's `CombatClassAttack` (`Unit.AttackDamageClassType`); basic without
	 * the key or for a name the SDK does not know.
	 */
	public readonly AttackDamageType: AttackDamageType
	/**
	 * Armor type from the data's `CombatClassDefend` (`Unit.ArmorType`); basic without the key or
	 * for a name the SDK does not know.
	 */
	public readonly ArmorType: ArmorType
	/**
	 * Radius of the unit's hull for the data's `BoundsHullName`: 24 for `DOTA_HULL_SIZE_HERO`,
	 * which a missing key gives, 8 for `DOTA_HULL_SIZE_SMALL`, 144 for `DOTA_HULL_SIZE_TOWER`, 298
	 * for `DOTA_HULL_SIZE_BUILDING`, the Ancient's; 0 for a name the SDK does not know.
	 */
	public readonly HullRadius: number
	/**
	 * Room kept around the hull for the data's `BoundsHullName`: 3 for `DOTA_HULL_SIZE_HERO`, which
	 * a missing key gives; 0 for a name the SDK does not know. `Unit.PaddedCollisionRadius` adds it
	 * to `HullRadius`.
	 */
	public readonly CollisionPadding: number
	/**
	 * The data's `ProjectileCollisionSize`; 0 without the key, where `Unit.ProjectileCollisionSize`
	 * takes `HullRadius` instead.
	 */
	public readonly ProjectileCollisionSize: number
	/** The data's `RingRadius`; 70 without the key. */
	public readonly RingRadius: number
	/** The minimap icon the data names in `MinimapIcon`; the unit's own name without the key. */
	public readonly MinimapIcon: string
	/** The data's `MinimapIconSize`; -1 without the key. */
	public readonly MinimapIconSize: number
	/** Whether the data's `HasInventory` is a number other than 0; true without the key. */
	public readonly HasInventory: boolean
	/**
	 * Whether the data's `DisableDamageDisplay` is a number other than 0: the game shows no damage
	 * numbers on the unit, a prop or a dummy rather than a fighter - Dark Carnival's vases, crates
	 * and barrels, Cogliacci's daggers and bounce balls, the Gaoler's lamp. False without the key.
	 * @example
	 * const fighter = unit.IsEnemy(hero) && !unit.UnitData.DisableDamageDisplay
	 */
	public readonly DisableDamageDisplay: boolean
	/**
	 * Whether the unit is a creep of the jungle's camps: its data marks it a neutral unit type
	 * (`IsNeutralUnitType`) and builds it on the neutral creep class - not an event's neutral
	 * unit, a Diretide greevil, nor Roshan.
	 * @example
	 * const campCreeps = [...UnitData.globalStorage.values()].filter(data => data.IsNeutralCreep)
	 */
	public readonly IsNeutralCreep: boolean
	/**
	 * Height of the health bar over the unit from the data's `HealthBarOffset`; 200 without the
	 * key. `Unit.HealthBarOffset` falls back to it when neither the game nor a wearable gives one.
	 */
	public readonly HealthBarOffset: number
	/**
	 * The unit's name for display from the data's `workshop_guide_name`. Without the key, its unit
	 * name past `npc_`, `dota_` and `hero_` with each word capitalized: `Creep Badguys Melee` for
	 * `npc_dota_creep_badguys_melee`.
	 */
	public readonly WorkshopName: string
	/**
	 * Other names players know the hero by, from its data's `NameAliases` - `sf` and `nevermore`
	 * for Shadow Fiend, `wr` and `Lyralei` for Windranger; none for a unit the data names none for.
	 */
	public readonly NameAliases: readonly string[]
	/**
	 * Primary attribute from the data's `AttributePrimary`; strength without the key. Modifiers can
	 * change a hero's (`Unit.PrimaryAttribute`).
	 */
	public readonly AttributePrimary: Attributes
	/** How the unit moves, from the data's `MovementCapabilities`; on the ground without it. */
	public readonly MovementCapabilities: DOTAUnitMoveCapability
	/** How the unit attacks, as its data says: melee, ranged, or not at all. */
	public readonly AttackCapabilities: DOTAUnitAttackCapability
	/** Armor from the data's `ArmorPhysical`; 0 without the key. */
	public readonly ArmorPhysical: number
	/** Magic resistance from the data's `MagicalResistance`, percent; 0 without the key. */
	public readonly MagicalResistance: number
	/**
	 * The abilities of the data's slots `Ability1` to `Ability16`, each name mapped to true. An
	 * empty slot, a name starting with `special_` and one holding `hidden` are left out.
	 */
	public readonly Abilities: Map<string, boolean>
	/**
	 * The hero's talents: the abilities of the data's slots from `AbilityTalentStart` on, 10 by
	 * `npc_dota_hero_base`, up to the first empty one. Empty for a unit without the key.
	 */
	public readonly Talents: Set<string>
	/**
	 * The hero's facets in the order of its data's `Facets` block, deprecated ones included:
	 * `Hero.HeroFacet` names the one at the hero's facet key less one. Empty without the block.
	 */
	public readonly Facets: IFacetData[]
	/**
	 * The data's `AttackSpeedActivityModifiers` as `[attack speed, activity modifier]` pairs,
	 * fastest first (Axe's `fast` at 170): `Unit.CalculateActivityModifiers` adds the modifier of
	 * the first pair whose speed the unit's attack speed reaches. Empty without the key.
	 */
	public readonly AttackSpeedActivityModifiers: [number, string][]
	/**
	 * The data's `MovementSpeedActivityModifiers` as `[move speed, activity modifier]` pairs,
	 * fastest first (Axe's `run` at 340, `jog` at 0), chosen by move speed as
	 * `AttackSpeedActivityModifiers` is by attack speed. Empty without the key.
	 */
	public readonly MovementSpeedActivityModifiers: [number, string][]
	/**
	 * The data's `AttackRangeActivityModifiers` as `[attack range, activity modifier]` pairs,
	 * longest first; empty without the key. `Unit.CalculateActivityModifiers` does not use them.
	 */
	public readonly AttackRangeActivityModifiers: [number, string][]
	/** Whether the unit attacks from range, as its data says - a ranged attack, directional or not. */
	public get IsRanged(): boolean
}
