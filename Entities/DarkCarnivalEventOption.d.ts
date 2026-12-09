// AUTO-GENERATED - do not edit.
/**
 * One choice a Dark Carnival event NPC offers a player (`DarkCarnivalPlayerEventOptions.Options`);
 * `DarkCarnivalSDK.PickEventOption` takes it by its index there. It is what the server sent when
 * the list was read.
 */
declare class DarkCarnivalEventOption {
	/** The option's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/**
	 * The game's name for it, such as `fill`, `scrap`, `buy` or `universal_amplifier`; empty for a
	 * door prize's relic and a dismiss.
	 */
	public readonly Name: string
	/**
	 * The Panorama path of its icon:
	 * `file://{images}/events/dark_carnival/pve/icons/augments/scrap.png`; empty when it shows
	 * the icon of {@link AbilityID}.
	 */
	public readonly ImageName: string
	/**
	 * The localization token of its description:
	 * `#DOTA_Tooltip_Ability_item_dark_carnival_relic_wingmans_badge`; empty for none.
	 */
	public readonly Description: string
	/** The localization token of its short description; empty for none. */
	public readonly SubDescription: string
	/**
	 * The ability or item ID of what it is about: the relic a door prize hands out, the affix Doozy
	 * sells, the item the augment smith gives back; -1 for none.
	 */
	public readonly AbilityID: number
	/** The level of {@link AbilityID}, such as the affix's. */
	public readonly AbilityLevel: number
	/** How many are left to take; 0 once taken. */
	public readonly Stock: number
	/** The gold taking it costs. */
	public readonly GoldCost: number
	/** The gold taking it gives. */
	public readonly GoldReward: number
	/** The carnival tickets taking it costs. */
	public readonly TicketCost: number
	/** Whether it closes the dialog without taking anything, as the shopkeeper's only option does. */
	public readonly IsDismiss: boolean
	/** The name of {@link AbilityID}; `undefined` while it names none. */
	public get AbilityName(): Nullable<string>
}
