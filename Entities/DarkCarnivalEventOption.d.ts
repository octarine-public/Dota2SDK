// AUTO-GENERATED - do not edit.
/**
 * One choice a Dark Carnival event NPC offers a player, an entry of
 * `DarkCarnivalEventOffer.Options`. The texts are localization tokens of the event (`#…`), empty
 * where the server sends none; a getter answers 0, -1 for an ability id, for a field not sent.
 */
declare class DarkCarnivalEventOption {
	/** The entry's networked fields as the server sent them, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/** The choice's title token. */
	public get Name(): string
	/** The token of what the choice gives: for an item or a relic, its name. */
	public get Description(): string
	/** The token of the line under {@link Description}: for an item or a relic, its short text. */
	public get SubDescription(): string
	/** The id of the ability or item the choice gives; -1 for none. */
	public get AbilityID(): number
	/** The id of a second ability or item the choice gives; -1 for none. */
	public get SecondAbilityID(): number
	/** The level of what {@link AbilityID} gives. */
	public get AbilityLevel(): number
	/** How many times the choice can still be taken. */
	public get Stock(): number
	/** Gold the choice costs. */
	public get GoldCost(): number
	/** Gold the choice pays. */
	public get GoldReward(): number
	/** Cogs, the event's tickets, the choice costs. */
	public get TicketCost(): number
	/** Whether the choice only closes the NPC's dialog. */
	public get IsDismiss(): boolean
}
