// AUTO-GENERATED - do not edit.
/**
 * One player's state in a Dark Carnival run, an entry of `DarkCarnivalGameMode.PlayerData` by
 * player ID. A getter answers 0 for a field the server has not sent.
 */
declare class DarkCarnivalPlayerData {
	/** The entry's networked fields as the server sent them, which the getters read. */
	public readonly properties: EntityPropertiesNode
	/** Respawns the player has left. */
	public get RespawnsLeft(): number
	/** Respawns the player has gained on top of the run's own. */
	public get MaxRespawnsBonus(): number
	/** Cogs, the event's tickets, the player holds. */
	public get CarnivalTickets(): number
	/** Gold the player owes the run. */
	public get GoldDebt(): number
	/** Gold the next reroll of the shop costs the player. */
	public get RerollCost(): number
	/** Free rerolls of the shop the player has left. */
	public get FreeRerollsRemaining(): number
}
