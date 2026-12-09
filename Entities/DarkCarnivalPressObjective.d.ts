// AUTO-GENERATED - do not edit.
/** An optional objective of a Dark Carnival round: stand on its buttons. */
declare class DarkCarnivalPressObjective extends DarkCarnivalOptionalObjective {
	/** The buttons stood on. */
	public readonly Pressed: number
	/** The buttons. */
	public readonly Total: number
	/**
	 * The buttons; a unit standing on one has `modifier_dark_carnival_pressure_plate_standing`,
	 * the VIP on one of them from the start.
	 */
	public get Buttons(): readonly Unit[]
}
