// AUTO-GENERATED - do not edit.
/**
 * A character of a Dark Carnival match that offers each player a choice: the door prize's relics,
 * the shopkeeper's shop. A hero ordered to it (`Unit.MoveToTarget`) opens its dialog in range
 * (`DarkCarnivalEventNPCInteracted`), and `DarkCarnivalSDK.PickEventOption` answers it.
 */
declare class DarkCarnivalEventNPC extends Unit {
	/** Each player's choices, indexed by player ID; a new array after each change. */
	public get PlayerOptions(): readonly DarkCarnivalPlayerEventOptions[]
	/** {@link PlayerOptions} of `playerID`; `undefined` when there are none. */
	public GetPlayerOptions(playerID: number): Nullable<DarkCarnivalPlayerEventOptions>
}
