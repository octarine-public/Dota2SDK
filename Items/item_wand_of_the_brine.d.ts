// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's Wand of the Brine: Brinefoam bubbles an allied hero or its owner for
 * `bubble_duration`, healing it `bubble_heal_per_tick` every `heal_tick_interval`. The server
 * sends the bubbled unit INVULNERABLE, MAGIC_IMMUNE, STUNNED, ROOTED, DISARMED and OUT_OF_GAME
 * with `modifier_item_wand_of_the_brine_bubble`: nothing reaches it and it does nothing meanwhile.
 */
declare class item_wand_of_the_brine extends Item {
	public get AppliesUnitState(): bigint
	/** What keeps harm off the bubbled unit: its invulnerability and its magic immunity. */
	public get GuardUnitState(): bigint
}
