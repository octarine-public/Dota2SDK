// AUTO-GENERATED - do not edit.
/** A player's pawn, the entity `Player.Pawn` holds. */
declare class PlayerPawn extends Entity {
	/**
	 * Always false: the game sends it in the player's `DataTeamPlayer.AutoMarkForBuy`, not on the
	 * pawn.
	 * @deprecated
	 */
	public readonly AutoMarkForBuy: boolean
	/**
	 * Always false: the game sends it in the player's `DataTeamPlayer.BuybackProtectionEnabled`,
	 * not on the pawn.
	 * @deprecated
	 */
	public readonly BuybackProtectionEnabled: boolean
	/**
	 * Always empty: the game sends it in the player's `DataTeamPlayer.ControlledUnits`, not on the
	 * pawn.
	 * @deprecated
	 */
	public readonly ControlledUnits: number[]
	/** Ignored: setting it changes nothing, and it reads `undefined`. */
	public set CustomGlowColor(_: Nullable<Color>)
	/** Ignored: setting it changes nothing, and it reads `undefined`. */
	public set CustomDrawColor(_: Nullable<[Color, RenderMode]>)
}
