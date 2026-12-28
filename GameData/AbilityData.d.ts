// AUTO-GENERATED - do not edit.
/** How a special value is read with the bonuses of the unit holding the ability. */
interface ISpecialValueOptions {
	/**
	 * Whether a bonus keyed `special_bonus_facet_<facet>` applies when the owner's `HeroFacet` is
	 * `<facet>`. Off, such a bonus applies as a talent does: when the owner, or the unit owning it,
	 * has learned an ability of that name. `Ability.GetSpecialValue` has it on by default, off for
	 * a stolen ability.
	 */
	useFacet?: boolean
}
/**
 * Percent the Dark Carnival's affixes in an item's sockets add to the item's own values, those its
 * data marks for one or the other.
 */
interface IItemRaise {
	/** To its stats and passive values, marked `apply_stat_bonus`: Item Base Stats. */
	readonly Stat: number
	/** To the values of its active, marked `apply_active_bonus`: Item Active Ability. */
	readonly Active: number
}
/**
 * A stat an item raises, as a line of its tooltip names it: `+$agi` is agility, `%+$move_speed`
 * movement speed in percent. The game's localization names the stat
 * `dota_ability_variable_<Name>`.
 */
interface IAbilityStat {
	/** The word after the line's `$`: `agi`, `health`, `move_speed`… */
	readonly Name: string
	/** Whether the line shows the value as a percentage, starting with `%`. */
	readonly Percentage: boolean
}
/**
 * The game's data of one ability or item: its entry in `scripts/npc/npc_abilities.txt`,
 * `items.txt`, a hero's `AbilityDefinitions` or the custom files, with a custom game's
 * `npc_abilities_override.txt` laid over it. An entry takes every key it does not set from the
 * entry its `BaseClass` names, `ability_base` when it names none. Loaded anew each
 * time the client joins a server; an ability's own is `Ability.AbilityData`.
 * @example
 * const range = AbilityData.GetAbilityByName("item_blink")?.GetSpecialValue("blink_range", 1)
 */
declare class AbilityData {
	/**
	 * The data of no entry, every member at its value for a missing key. An ability whose name the
	 * game's files do not define gets this one as its `Ability.AbilityData`.
	 */
	public static readonly empty: AbilityData
	/** Every entry the game's files define, by name. */
	public static readonly globalStorage: Map<string, AbilityData>
	/**
	 * Names of the abilities drawn with their own icon though they sit in the innate slot
	 * (`InInnateSlot`), where `ImageData.GetSpellTexture` gives the rest the innate glyph. Blur,
	 * Mischief and Electromagnetic Repulsion add their names when an ability of theirs is created.
	 */
	public static readonly ShouldBeDrawable: Set<string>
	/**
	 * Empties every table of the class: `globalStorage`, the ids `GetAbilityNameByID` reads, the
	 * neutral tiers and `ShouldBeDrawable`. The SDK does so before each load; called from a script,
	 * it leaves every lookup empty until the client joins a server again.
	 */
	public static DisposeAllData(): void
	/** The data of the ability or item `name`; `undefined` for a name the game does not define. */
	public static GetAbilityByName(name: string): Nullable<AbilityData>
	/**
	 * The name `scripts/npc/npc_ability_ids.txt`, or a custom game's `npc_ability_ids_custom.txt`,
	 * gives the ability or item of id `id`; `undefined` for an id neither lists.
	 */
	public static GetAbilityNameByID(id: number): Nullable<string>
	/**
	 * The recipe that makes the item `name`, the entry whose `ItemResult` it is; `undefined` for an
	 * item no recipe makes. Searches `globalStorage` entry by entry.
	 */
	public static GetItemRecipeName(name: string): Nullable<string>
	/**
	 * How it is cast and what it is, the bitmask its data's `AbilityBehavior` spells out
	 * (`DOTA_ABILITY_BEHAVIOR_UNIT_TARGET | …`); `DOTA_ABILITY_BEHAVIOR_NONE` when absent. A
	 * class may name its own: `Ability.AbilityBehaviorMask`.
	 */
	public readonly AbilityBehavior: DOTA_ABILITY_BEHAVIOR
	/** Basic, ultimate, attributes or hidden, by the data's `AbilityType`; basic when absent. */
	public readonly AbilityType: ABILITY_TYPES
	/**
	 * The pools it raises, health (`HP`), mana (`Mana`), both (`All`) or none, told by the names of
	 * its special values: `bonus_all_stats` or `bonus_stats` both; `bonus_strength`, `bonus_str` or
	 * `bonus_health` health; `bonus_intellect`, `bonus_intelligence`, `bonus_int`, `bonus_mana` or
	 * `intelligence_pct` mana.
	 */
	public readonly BonusStats: EDOTASpecialBonusStats
	/**
	 * The highest level it reaches: the data's `MaxLevel`, else `MaxUpgradeLevel`, else 3 for an
	 * ultimate and 4 for the rest. `Ability.MaxLevel` may override it.
	 */
	public readonly MaxLevel: number
	/**
	 * The target flags its data's `AbilityUnitTargetFlags` spells out, as a bitmask
	 * (`DOTA_UNIT_TARGET_FLAG_MAGIC_IMMUNE_ENEMIES | …`); `DOTA_UNIT_TARGET_FLAG_NONE` when
	 * absent.
	 */
	public readonly TargetFlags: DOTA_UNIT_TARGET_FLAGS
	/**
	 * The teams it may target, the bitmask its data's `AbilityUnitTargetTeam` spells out
	 * (`DOTA_UNIT_TARGET_TEAM_BOTH` holds friendly and enemy); `DOTA_UNIT_TARGET_TEAM_NONE` when
	 * absent. A class may name its own: `Ability.TargetTeamOf`.
	 */
	public readonly TargetTeam: DOTA_UNIT_TARGET_TEAM
	/**
	 * The kinds of unit it may target, the bitmask its data's `AbilityUnitTargetType` spells out
	 * (`DOTA_UNIT_TARGET_HERO | DOTA_UNIT_TARGET_BASIC`); `DOTA_UNIT_TARGET_NONE` when absent. A
	 * class may name its own: `Ability.TargetTypeOf`.
	 */
	public readonly TargetType: DOTA_UNIT_TARGET_TYPE
	/**
	 * The data's `SpellDispellableType`: `SPELL_DISPELLABLE_YES`, `…_YES_STRONG` or `…_NO`;
	 * `SPELL_DISPELLABLE_NONE` when absent, which `IsDispellable` counts as dispellable.
	 */
	public readonly SpellDispellableType: SPELL_DISPELLABLE_TYPES
	/**
	 * The name of the cooldown it shares with every entry giving the same, the data's
	 * `AbilitySharedCooldown`; its own name when that is absent or empty.
	 */
	public readonly SharedCooldownName: string
	/**
	 * The model its data names under `Model`, for an item the one it lies on the ground as
	 * (`Item.GroundModelName`); empty when absent.
	 */
	public readonly ModelName: string
	/** The model its data names under `ModelAlternate`; empty when absent. */
	public readonly AlternateModelName: string
	/**
	 * The ability its data's `DependentOnAbility` names; empty when absent. An innate that names
	 * one is hidden (`Ability.IsInnateHidden`).
	 */
	public readonly DependentOnAbility: string
	/** Whether its name starts with `item_`: an item or a recipe. */
	public readonly IsItem: boolean
	/** Whether Aghanim's Scepter grants the ability, by the data's `IsGrantedByScepter`. */
	public readonly IsGrantedByScepter: boolean
	/** Whether Aghanim's Shard grants the ability: the hero has no slot for it without the Shard. */
	public readonly IsGrantedByShard: boolean
	/**
	 * Its id: the data's `ID`, else the one `scripts/npc/npc_ability_ids.txt` lists for its name;
	 * -1 for neither.
	 */
	public readonly ID: number
	/**
	 * The particle its data names under `Effect`, such as
	 * `particles/generic_gameplay/dropped_aegis.vpcf`; empty when absent.
	 */
	public readonly EffectName: string
	/** Its price in gold, the data's `ItemCost`; 0 when absent. */
	public readonly Cost: number
	/** Whether it is its hero's innate ability, `Innate` 1 in its data. */
	public readonly IsInnate: boolean
	/**
	 * Whether the data's `ItemPurchasable` is not 0; false when absent. `ability_base` sets it to
	 * 1, so an entry inheriting it reads true, hero abilities included.
	 */
	public readonly Purchasable: boolean
	/**
	 * Whether the game took it out, `IsObsolete` 1 in its data: an item a patch removed keeps its
	 * entry, its recipe too, marked so.
	 */
	public readonly IsObsolete: boolean
	/**
	 * Whether its owner may cast it while the game hides it, `IsCastableWhileHidden` 1 in its data:
	 * Templar Assassin's Hidden Gates, the Dark Carnival's box opening.
	 */
	public readonly IsCastableWhileHidden: boolean
	/** The damage type its data's `AbilityUnitDamageType` names; `DAMAGE_TYPE_NONE` when absent. */
	public readonly DamageType: DAMAGE_TYPES
	/**
	 * Hero levels between two upgrades of it: the data's `LevelsBetweenUpgrades`, else the step
	 * the game takes for one whose data names none, 6 for an ultimate and 2 for the rest.
	 */
	public readonly LevelsBetweenUpgrades: number
	/**
	 * The hero level it can first be learned at, the data's `RequiredLevel`; without it 6 for an
	 * ultimate and 1 for the rest.
	 */
	public readonly RequiredLevel: number
	/**
	 * How it treats spell-immune units, the data's `SpellImmunityType`; `SPELL_IMMUNITY_NONE` when
	 * absent. `CanHitSpellImmuneEnemy` and `CanHitSpellImmuneAlly` read it.
	 */
	public readonly AbilityImmunityType: SPELL_IMMUNITY_TYPES
	/**
	 * Whether the data's `ItemDisplayCharges` is not 0, which makes `Item.ShouldDisplayCharges`
	 * true; false when absent.
	 */
	public readonly ItemDisplayCharges: boolean
	/** Whether the data's `ItemHideCharges` is not 0; false when absent. */
	public readonly ItemHideCharges: boolean
	/** Whether the Secret Shop sells it, by the data's `SecretShop`; false when absent. */
	public readonly SecretShop: boolean
	/**
	 * On a recipe, the ways to build its item (`ItemRequirements`): each a list of the item names
	 * it takes, kept as written, `item_blink*` with its star, without the empty name a trailing `;`
	 * leaves (Octarine Core's). Empty when absent.
	 */
	public readonly ItemRequirements: string[][]
	/**
	 * The data's `ItemQuality` as written: `component`, `common`, `rare`, `epic`, `artifact`,
	 * `consumable`, `secret_shop`…; `undefined` when absent.
	 */
	public readonly ItemQuality: Nullable<string>
	/** On a recipe, the item it makes (`ItemResult`); `undefined` when absent. */
	public readonly ItemResult: Nullable<string>
	/**
	 * The values it changes on other abilities and items, as a Dark Carnival affix does: a block of
	 * its `AbilityValues` named after one holds each value's amount at each of its own levels. By
	 * that one's name, then the value's; empty for nearly every entry.
	 */
	public readonly ValueChanges: ReadonlyMap<string, ReadonlyMap<string, readonly number[]>>
	/**
	 * The modifier a Dark Carnival affix does what it does through, its data's `AffixModifierName`;
	 * empty when absent.
	 */
	public readonly AffixModifierName: string
	/**
	 * The pool a Dark Carnival affix comes from, its data's `AffixPool`: `Item`, `Eldritch`…; empty
	 * when absent, as for an affix of an ability or a relic.
	 */
	public readonly AffixPool: string
	/**
	 * Which other affixes of its item a Dark Carnival amplifier strengthens, its data's
	 * `AffixSupportCondition`: `All`, or `Adjacent` for those in the sockets beside its own; empty
	 * for an affix that is no amplifier.
	 */
	public readonly AffixSupportCondition: string
	/**
	 * The game mode modifier a Dark Carnival eldritch affix weakens the hero through, its data's
	 * `EldritchModifier`: `eldritch_augment_move_speed`; empty when absent.
	 */
	public readonly EldritchModifier: string
	/**
	 * The gold its data's `AbilityGoldCost` names for each level, as a Dark Carnival affix's price;
	 * empty when absent.
	 */
	public readonly GoldCosts: readonly number[]
	/** The data's `ItemStockTime` read as a whole number, `900.0` as 900; 0 when absent. */
	public readonly ItemStockTime: number
	/** Whether Aghanim's Shard upgrades it, `HasShardUpgrade` 1 in its data. */
	public readonly HasShardUpgrade: boolean
	/** Whether Aghanim's Scepter upgrades it, `HasScepterUpgrade` 1 in its data. */
	public readonly HasScepterUpgrade: boolean
	/**
	 * Whether the data's `ItemIsNeutralDrop` is 1; false when absent. Whether the neutral items
	 * pool holds it now is `NeutralTier`.
	 */
	public readonly ItemIsNeutralDrop: boolean
	/**
	 * Whether the data's `ItemIsNeutralActiveDrop` is 1; false when absent. Whether the neutral
	 * items pool holds it now is `NeutralTier`.
	 */
	public readonly ItemIsNeutralActiveDrop: boolean
	/**
	 * Whether the data's `ItemIsNeutralPassiveDrop` is 1; false when absent. A Dark Carnival relic:
	 * it goes to its holder's relics, not to an inventory slot.
	 */
	public readonly ItemIsNeutralPassiveDrop: boolean
	/**
	 * The tier of the neutral items pool the item stands in now (`scripts/npc/neutral_items.txt`),
	 * from 1; 0 for an item no tier holds - a shop's item, or a neutral one the pool no longer has.
	 */
	public readonly NeutralTier: number
	/** The data's `ShouldBeSuggested` read as a whole number; -1 when absent. */
	public readonly ShouldBeSuggested: number
	/**
	 * Whether a Tempest Double gets the item with the rest of its hero's: every item the data does
	 * not mark otherwise - consumables, the gem, the bottle, the rapier are marked.
	 */
	public readonly IsTempestDoubleClonable: boolean
	/** Whether the data's `SuggestPregame` is not 0; false when absent. */
	public readonly SuggestPregame: boolean
	/** Whether the data marks it a support item, `ItemSupport` not 0; false when absent. */
	public readonly ItemSupport: boolean
	/**
	 * Whether the item stays once its charges are spent, its data's `ItemPermanent` not 0; true
	 * when absent. Consumables, wards and the Shard are not.
	 */
	public readonly ItemPermanent: boolean
	/**
	 * Whether the data bars it from the neutral item slot, `SpeciallyBannedFromNeutralSlot` not 0;
	 * false when absent.
	 */
	public readonly SpeciallyBannedFromNeutralSlot: boolean
	/**
	 * The activity its caster plays to cast it, the data's `AbilityCastAnimation`
	 * (`ACT_DOTA_CAST_ABILITY_1`…); `undefined` when absent, 0 for a name `GameActivity` lacks.
	 */
	public readonly CastAnimation: Nullable<GameActivity>
	/** The ability its data's `LinkedAbility` names; empty when absent. */
	public readonly LinkedAbility: string
	/**
	 * The abilities its data's `SubAbilityNames` lists, split on `;`: Nose Dive names Nethertoxin
	 * and Corrosive Skin, which it lays where Viper lands. Empty when absent.
	 */
	public readonly SubAbilityNames: string[]
	/** Whether the data's `ShouldBeInitiallySuggested` is not 0; false when absent. */
	public readonly ShouldBeInitiallySuggested: boolean
	/** The stock the shop starts with, the data's `ItemStockInitial`; `undefined` when absent. */
	public readonly ItemStockInitial: Nullable<number>
	/**
	 * Whether it may be disassembled, the data's `ItemDisassembleRule`:
	 * `DOTA_ITEM_DISASSEMBLE_ALWAYS` or `…_NEVER`; `DOTA_ITEM_DISASSEMBLE_NONE` when absent.
	 */
	public readonly ItemDisassembleRule: DOTA_ITEM_DISASSEMBLE
	/** The data's `ItemAliases` split on `;`; empty when absent. */
	public readonly ItemAliases: string[]
	/**
	 * Whether its cast range is a special value, `AbilityCastRange` in `AbilityValues`, for
	 * `GetSpecialValue`; `GetCastRange` reads only the top-level key.
	 */
	public readonly HasCastRangeSpecial: boolean
	/** How far past its cast range a unit cast at may get while the cast point runs before the cast breaks off. */
	public readonly CastRangeBuffer: number
	/**
	 * Whether its mana cost is a special value, `AbilityManaCost` in `AbilityValues`, for
	 * `GetSpecialValue`; `GetManaCost` reads only the top-level key.
	 */
	public readonly HasManaCostSpecial: boolean
	/**
	 * Whether its channel time is a special value, `AbilityChannelTime` in `AbilityValues`, for
	 * `GetSpecialValue`; `GetChannelTime` reads only the top-level key.
	 */
	public readonly HasChannelTimeSpecial: boolean
	/**
	 * Whether its damage is a special value, `AbilityDamage` in `AbilityValues`, for
	 * `GetSpecialValue`; `GetAbilityDamage` reads only the top-level key.
	 */
	public readonly HasAbilityDamageSpecial: boolean
	/**
	 * Whether its cast point is a special value, `AbilityCastPoint` in `AbilityValues`, for
	 * `GetSpecialValue`; `GetCastPoint` reads only the top-level key.
	 */
	public readonly HasCastPointSpecial: boolean
	/**
	 * Whether its charges are a special value, `AbilityCharges` in `AbilityValues`, for
	 * `GetSpecialValue`; `GetMaxCharges` reads only the top-level key.
	 */
	public readonly HasMaxChargesSpecial: boolean
	/**
	 * Whether its charge restore time is a special value, `AbilityChargeRestoreTime` in
	 * `AbilityValues`, for `GetSpecialValue`; `GetChargeRestoreTime` reads only the top-level key.
	 */
	public readonly HasChargeRestoreTimeSpecial: boolean
	/**
	 * Whether its cooldown is a special value, `AbilityCooldown` in `AbilityValues`, for
	 * `GetSpecialValue`; `GetMaxCooldownForLevel` reads only the top-level key.
	 */
	public readonly HasMaxCooldownSpecial: boolean
	/**
	 * Whether its duration is a special value, `AbilityDuration` in `AbilityValues`, for
	 * `GetSpecialValue`; `GetMaxDurationForLevel` reads only the top-level key.
	 */
	public readonly HasMaxDurationSpecial: boolean
	/**
	 * Whether its health cost is a special value, `AbilityHealthCost` in `AbilityValues`, for
	 * `GetSpecialValue`; `GetHealthCost` reads only the top-level key.
	 */
	public readonly HasHealthCostSpecial: boolean
	/**
	 * Whether Break turns it off, by the data's `IsBreakable`; false when absent. A modifier of it
	 * counts as disabled by its unit's Break only when this is set (`Modifier.IsPassiveDisabled`).
	 */
	public readonly IsBreakable: boolean
	/** Whether the item may go to the backpack: `AllowedInBackpack` 1 in its data, or absent. */
	public readonly AllowedInBackpack: boolean
	/** The name of the ability or item, the key it has in `globalStorage`. */
	public get Name(): string
	/** Whether the static `AbilityData.ShouldBeDrawable` holds its name. */
	public get ShouldBeDrawable(): boolean
	/**
	 * Whether its `AbilityValues` hold any value. An item without one, such as a courier or a
	 * token, has no effect its data describes.
	 */
	public get HasSpecialValues(): boolean
	/**
	 * The stats its tooltip lists, by the special value that gives each: the localization's line
	 * `DOTA_Tooltip_ability_<name>_<value>`, as `+$agi` or `%+$move_speed`. Empty for an entry
	 * whose tooltip lists none, as an ability's.
	 * @example
	 * const yasha = AbilityData.GetAbilityByName("item_yasha")
	 * for (const [value, stat] of yasha?.Stats ?? []) {
	 * 	console.log(stat.Name, stat.Percentage, yasha?.GetSpecialValue(value, 1))
	 * }
	 */
	public get Stats(): ReadonlyMap<string, IAbilityStat>
	/**
	 * The bonuses of the item under properties the game takes the largest of instead of adding up:
	 * Yasha's movement speed beside Manta's, a second pair of boots. Empty where neither the item's
	 * class nor a class it extends declares any.
	 */
	public get UniqueBonuses(): readonly IUniqueBonus[]
	/**
	 * How long the units it summons live (`summon_duration`), as a Necronomicon's; 0 for what
	 * summons none.
	 */
	public get SummonDuration(): number
	/**
	 * The upgrade the item gives its holder, Aghanim's Scepter's or Shard's, for good or for some
	 * rounds; `undefined` where neither the item's class nor a class it extends declares one.
	 */
	public get Upgrade(): Nullable<IItemUpgrade>
	/** Whether its `AbilityValues` hold the value `name`. */
	public HasSpecialValue(name: string): boolean
	/**
	 * Whether it reaches a spell-immune enemy: only where its `AbilityImmunityType` is
	 * `SPELL_IMMUNITY_ENEMIES_YES`.
	 */
	public get CanHitSpellImmuneEnemy(): boolean
	/**
	 * Whether it reaches a spell-immune ally: unless its `AbilityImmunityType` is
	 * `SPELL_IMMUNITY_ALLIES_NO`, as Aphotic Shield's and Nightmare's are.
	 */
	public get CanHitSpellImmuneAlly(): boolean
	/**
	 * Whether a dispel removes its effect, by its `SpellDispellableType`: false only for
	 * `SPELL_DISPELLABLE_NO`, so true where the data does not say.
	 */
	public get IsDispellable(): boolean
	/**
	 * Whether it sits in the innate slot under the innate glyph rather than its own icon: an
	 * innate (`IsInnate`) that is passive or flagged `DOTA_ABILITY_BEHAVIOR_INNATE_UI`, and flagged
	 * neither `DOTA_ABILITY_BEHAVIOR_FORCE_NO_INNATE_UI` nor `DOTA_ABILITY_BEHAVIOR_FORCE_KEYBIND`.
	 * `ImageData.GetSpellTexture` gives such an ability the glyph unless `ShouldBeDrawable` holds
	 * its name.
	 */
	public get InInnateSlot(): boolean
	/**
	 * Whether `AbilityBehavior` holds every bit of `flag`: the data's, not a class's own
	 * (`Ability.HasBehavior`).
	 */
	public HasBehavior(flag: DOTA_ABILITY_BEHAVIOR): boolean
	/**
	 * Whether `TargetTeam` holds every bit of `flag`: the data's, not a class's own
	 * (`Ability.HasTargetTeam`).
	 */
	public HasTargetTeam(flag: DOTA_UNIT_TARGET_TEAM): boolean
	/** Whether `BonusStats` holds every bit of `flag`. */
	public HasBonusStats(flag: EDOTASpecialBonusStats): boolean
	/** Whether `TargetFlags` holds every bit of `flag`. */
	public HasTargetFlags(flag: DOTA_UNIT_TARGET_FLAGS): boolean
	/**
	 * Whether `TargetType` holds every bit of `flag`: the data's, not a class's own
	 * (`Ability.HasTargetType`).
	 */
	public HasTargetType(flag: DOTA_UNIT_TARGET_TYPE): boolean
	/** The ability's icon, looked up in the game's files the first time it is read. */
	public get TexturePath(): string
	/**
	 * Its icon: `TexturePath`, or with `altCastState` on and `abilName` given, the icon of its
	 * alternate cast, `panorama/images/spellicons/<abilName>_secondary_png.vtex_c` (`items/` for an
	 * item), a path built without a check that the file exists.
	 */
	public GetTexturePath(altCastState: boolean, abilName?: string): string
	/**
	 * Whether the special value `specialName` scales with the strength of the attack that applies
	 * it (`apply_effectiveness`): a modifier it holds reads it at its `NetworkEffectiveness`.
	 */
	public IsAffectedByEffectiveness(specialName: string): boolean
	/**
	 * The special value `specialName` at `level` as the data writes it, no unit's bonus applied:
	 * one value per level. Past the top, where a relic or an affix adds a level, the game carries
	 * the list on by its last step, no further than 0; a falling cooldown shrinks by the share of
	 * it that step is, half at the most (`20 15 10` is 5, then 2.5). 0 for a level below 1, a name
	 * not among its special values, or a value only one facet has (`RequiresFacet`).
	 * @param abilityName Names the ability in the error a missing value logs under the debugger.
	 */
	public GetSpecialValue(specialName: string, level: number, abilityName?: string): number
	/**
	 * How much it changes the value `valueName` of the ability or item `abilityName` at `level`
	 * ({@link ValueChanges}): one amount per level, carried on past the top as the game does. 0 for
	 * a level below 1 or a value it does not change.
	 * @param amplifier Percent more an amplifier in the same item gives it, rounded up as in the
	 * game.
	 * @example
	 * const bounces = affix.AbilityData.GetValueChange("hoodwink_acorn_shot", "bounce_count", affix.Level)
	 */
	public GetValueChange(abilityName: string, valueName: string, level: number, amplifier?: number): number
	/**
	 * A Dark Carnival affix's own value `valueName` at `level`, what it gives through a modifier of
	 * its own or to the item it sits in: 15 of `magic_resistance_pct`. Carried on past the top as
	 * the game does; 0 for a level below 1 or a name not among its special values.
	 * @param amplifier Percent more an amplifier in the same item gives it, rounded up as in the
	 * game.
	 */
	public GetAffixValue(valueName: string, level: number, amplifier?: number): number
	/**
	 * The special value `specialName` at its top level with every bonus its data names for it:
	 * Aghanim's Scepter and Shard in any variant and every talent, but neither a facet's nor the
	 * per-hero-level `hero_levelup`. It reads no unit. 0 for a name not among its special values or
	 * a value only one facet has (`RequiresFacet`).
	 * @param abilityName Names the ability in the error a missing value logs under the debugger.
	 */
	public GetTopSpecialValue(specialName: string, abilityName?: string): number
	/**
	 * The special value `specialName` at `level` as `owner` has it: the data's value (0 where it
	 * needs a Shard, Scepter or facet `owner` lacks) with the bonuses `owner` holds: talents it or
	 * its unit learned, Scepter and Shard while `checkScepter` / `checkShard` are on, its facet's
	 * while `useFacet` is on, and `hero_levelup` per `levelup_interval` levels. A value marked
	 * `apply_curio_bonus` or `affected_by_aoe_increase` takes the Curio or AoE bonus, an area of 0
	 * none. 0 for a level below 1 or an unknown name.
	 * @param abilityName Names the ability in the error a missing value logs under the debugger.
	 * @param isStolen Whether `owner` stole it: with Aghanim's Shard and Devour, its AoE then grows
	 * by Devour's `bonus_aoe_pct` percent.
	 * @param raise What an item's sockets raise its values by (`Ability.Raise`).
	 */
	public GetSpecialValueWithTalent(owner: Unit, specialName: string, level: number, abilityName: string, { useFacet }: ISpecialValueOptions, checkShard?: boolean, checkScepter?: boolean, isStolen?: boolean, raise?: IItemRaise): number
	/**
	 * The cast range at `level` by the data's top-level `AbilityCastRange`, one value per level,
	 * carried on past the top as the game carries it; 0 for a level below 1 or no such key. See
	 * `HasCastRangeSpecial`.
	 * @param owner Whose modifiers' changes to count, a Dark Carnival affix's.
	 */
	public GetCastRange(level: number, owner?: Unit): number
	/**
	 * The health cost at `level` by the data's top-level `AbilityHealthCost`, one value per level,
	 * carried on past the top as the game carries it; 0 for a level below 1 or no such key. See
	 * `HasHealthCostSpecial`.
	 * @param owner Whose modifiers' changes to count, a Dark Carnival affix's.
	 */
	public GetHealthCost(level: number, owner?: Unit): number
	/**
	 * The mana cost at `level` by the data's top-level `AbilityManaCost`, one value per level,
	 * carried on past the top as the game carries it; 0 for a level below 1 or no such key. See
	 * `HasManaCostSpecial`.
	 * @param owner Whose modifiers' changes to count, a Dark Carnival affix's.
	 */
	public GetManaCost(level: number, owner?: Unit): number
	/**
	 * Seconds its effect lasts at `level` by the data's top-level `AbilityDuration`, one value per
	 * level, carried on past the top as the game carries it; 0 for a level below 1 or no such key.
	 * See `HasMaxDurationSpecial`.
	 */
	public GetMaxDurationForLevel(level: number): number
	/**
	 * Its cooldown in seconds at `level` by the data's top-level `AbilityCooldown`, one value per
	 * level, carried on past the top as the game carries it; 0 for a level below 1 or no such key.
	 * See `HasMaxCooldownSpecial`.
	 * @param owner Whose modifiers' changes to count, a Dark Carnival affix's.
	 */
	public GetMaxCooldownForLevel(level: number, owner?: Unit): number
	/**
	 * Seconds it channels at `level` by the data's top-level `AbilityChannelTime`, one value per
	 * level, carried on past the top as the game carries it; 0 for a level below 1 or no such key.
	 * See `HasChannelTimeSpecial`.
	 */
	public GetChannelTime(level: number): number
	/**
	 * Its damage at `level` by the data's top-level `AbilityDamage`, one value per level, carried
	 * on past the top as the game carries it; 0 for a level below 1 or no such key. See
	 * `HasAbilityDamageSpecial`.
	 * @param owner Whose modifiers' changes to count, a Dark Carnival affix's.
	 */
	public GetAbilityDamage(level: number, owner?: Unit): number
	/**
	 * Its cast point in seconds at `level` by the data's top-level `AbilityCastPoint`, one value
	 * per level, carried on past the top as the game carries it; 0 for a level below 1, no such key
	 * or a spell the game casts at once whatever its key says (`IMMEDIATE`: Windrun). See
	 * `HasCastPointSpecial`.
	 * @param owner Whose modifiers' changes to count, a Dark Carnival affix's.
	 */
	public GetCastPoint(level: number, owner?: Unit): number
	/**
	 * Its charges at `level` by the data's top-level `AbilityCharges`, one value per level, the
	 * last past the top; 0 for a level below 1 or no such key. See `HasMaxChargesSpecial`.
	 * @param owner Whose modifiers' changes to count, a Dark Carnival affix's.
	 */
	public GetMaxCharges(level: number, owner?: Unit): number
	/**
	 * Seconds one charge takes to restore at `level` by the data's top-level
	 * `AbilityChargeRestoreTime`, one value per level, carried on past the top as the game carries
	 * it; 0 for a level below 1 or no such key. See `HasChargeRestoreTimeSpecial`.
	 * @param owner Whose modifiers' changes to count, a Dark Carnival affix's.
	 */
	public GetChargeRestoreTime(level: number, owner?: Unit): number
}
