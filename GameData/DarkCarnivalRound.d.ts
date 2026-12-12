// AUTO-GENERATED - do not edit.
/**
 * A round of a Dark Carnival run (`DarkCarnivalSDK.Rounds`), from the game's event data: what its
 * fights pay and what the airlock after it holds. `DOTADarkCarnivalGameMode.RoundNumber` stays the
 * round's own through that airlock, so the shop open there is the one of `Rounds[RoundNumber]`.
 * @example
 * const rounds = DarkCarnivalSDK.Rounds
 * const last = rounds.findLastIndex(round => round.HasShop)
 */
declare class DarkCarnivalRound {
	/** The gold its fights pay each player, rewards for crates and objectives aside. */
	public readonly Gold: number
	/** The experience its fights give each hero. */
	public readonly Experience: number
	/** The unit names of the event NPCs that wait in the airlock after it. */
	public readonly AirlockNPCs: readonly string[]
	/** The cheapest item the shop after it rolls. */
	public readonly ShopMinItemCost: number
	/** The dearest item the shop after it rolls. */
	public readonly ShopMaxItemCost: number
	/** What the first reroll of the shop after it costs. */
	public readonly RerollBaseCost: number
	/** The encounters the game picks one of when it starts, as its data lists them. */
	public readonly Encounters: readonly DarkCarnivalEncounter[]
	/** Whether it goes on in the room of the round before it, as a boss's second phase does. */
	public readonly ContinuesPreviousRoom: boolean
	/** Whether the shopkeeper waits in the airlock after it. */
	public get HasShop(): boolean
}
