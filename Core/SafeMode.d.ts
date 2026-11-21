// AUTO-GENERATED - do not edit.
/**
 * Dota's Safe mode, split by what would give a feature away: the Settings tab opens the Safe mode
 * window with a card and a switch for each part. Register a control on the part that answers for
 * it.
 * @example
 * DotaSafeMode.ConVars.RegisterOption(weather, 0)
 */
declare class CDotaSafeMode {
	/**
	 * The part for the server's checks on orders. Holds the humanizer off.
	 */
	public readonly ServerAntiCheat: MenuSDK.CSafeModeGroup
	/** Features that write the game's console variables, which the server can read. */
	public readonly ConVars: MenuSDK.CSafeModeGroup
	/**
	 * Features that lift what a low communication score restricts. The game server reports how
	 * long each player talked to Valve after the match.
	 */
	public readonly Communication: MenuSDK.CSafeModeGroup
}
/** Dota's Safe mode and its parts: the one {@link CDotaSafeMode}. */
declare const DotaSafeMode: CDotaSafeMode
