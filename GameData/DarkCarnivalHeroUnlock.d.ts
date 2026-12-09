// AUTO-GENERATED - do not edit.
/**
 * A hero Dark Carnival lets be picked only once the account bought it with the event's currency
 * (`DarkCarnivalSDK.HeroUnlocks`). Its numbers are the game's data for the unlock.
 */
declare class DarkCarnivalHeroUnlock {
	/** The hero's unit name: `npc_dota_hero_kez`. */
	public readonly HeroName: string
	/** Currency the unlock costs. */
	public readonly Cost: number
	/** Whether the account must have reached the second chapter of the event's second act first. */
	public readonly RequiresAct2Chapter2: boolean
	/** The hero's ID; -1 until a game's unit data is loaded. */
	public get HeroID(): number
}
