// AUTO-GENERATED - do not edit.
/**
 * A hero Dark Carnival is played with (`DarkCarnivalSDK.Heroes`): what its shop offers it, from
 * the game's event data, and whether it has to be bought first.
 */
declare class DarkCarnivalHero {
	/** The hero's unit name: `npc_dota_hero_kez`. */
	public readonly HeroName: string
	/** What buying it costs; `undefined` for a hero every account plays. */
	public readonly Unlock: Nullable<DarkCarnivalHeroUnlock>
	/** The items the shop can offer it. */
	public readonly Items: readonly string[]
	/** The antiques the shop can offer it. */
	public readonly Antiques: readonly string[]
	/** The souvenirs it can be offered; one no other hero has is its own. */
	public readonly Souvenirs: readonly string[]
	/** The souvenirs an offering mixes in beside {@link Souvenirs}. */
	public readonly FlexSouvenirs: readonly string[]
	/** The hero's ID; -1 until a game's unit data is loaded. */
	public get HeroID(): number
}
