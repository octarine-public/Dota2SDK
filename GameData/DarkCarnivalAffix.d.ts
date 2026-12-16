// AUTO-GENERATED - do not edit.
/**
 * A stat an affix changes on the hero carrying the item it sits on (`DarkCarnivalAffix.HeroStats`),
 * named as an item's tooltip names it (`IAbilityStat`) where an item gives it, and otherwise
 * `spell_amp`, `outgoing_damage`, `incoming_damage` or `shop_discount`.
 */
interface IAffixStat extends IAbilityStat {
	/** How much it gives at the level asked for; negative where it takes. */
	readonly Amount: number
}
/**
 * A Dark Carnival affix as its data describes it (`DarkCarnivalSDK.GetAffix`): what it changes and
 * the gold the shop asks for it on top of the item it comes on.
 */
interface DarkCarnivalAffix {
	/** Its name: `item_dark_carnival_affix_crystal_maiden_frostbite_duration`. */
	readonly Name: string
	/** The entry of the game's item data it is read from. */
	readonly AbilityData: AbilityData
	/**
	 * Whether it is an eldritch affix, one that takes from the hero rather than gives, its data's
	 * `AffixPool` being `Eldritch`. The shop sells an item with one at the item's own price.
	 */
	get IsEldritch(): boolean
	/**
	 * Whether it changes a value of the ability or item `abilityName`
	 * (`AbilityData.ValueChanges`), what most affixes do.
	 */
	Changes(abilityName: string): boolean
	/**
	 * The gold the shop asks for it at `level` on top of the item it comes on, before the item's
	 * discount: its data's `AbilityGoldCost` (`AbilityData.GoldCosts`), else the game mode's
	 * default for the level; the top level's past it, 0 below level 1. An enchantment scroll asks
	 * a multiple of it.
	 */
	GoldCost(level: number): number
	/** The highest level the shop sells it at: one for each gold cost `GoldCost` reads. */
	get MaxLevel(): number
	/**
	 * The percentage the stats of the item it sits on grow by at `level`; 0 for an affix that
	 * does something else.
	 */
	ItemStatBonus(level: number): number
	/**
	 * The percentage the active of the item it sits on grows by at `level`; 0 for an affix that
	 * does something else.
	 */
	ItemActiveBonus(level: number): number
	/**
	 * The stats it changes on the hero at `level`, as an event NPC's affix does (Zappy's spell
	 * amplification, Tiny's growth, Splashy's attributes); empty for an affix that changes an
	 * ability or an item instead. An eldritch affix takes what its game mode modifier
	 * (`AbilityData.EldritchModifier`) does: the modifier's amounts at level 1, and the amounts it
	 * names per rarity more at each level after - an all-stats eldritch of level 1 takes 2 of each
	 * attribute in the game, the base amount alone. The same array for each level.
	 * @example
	 * for (const stat of affix.HeroStats(1)) {
	 * 	console.log(stat.Name, stat.Percentage, stat.Amount)
	 * }
	 */
	HeroStats(level: number): readonly IAffixStat[]
}
