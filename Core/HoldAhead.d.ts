// AUTO-GENERATED - do not edit.
/** A stretch a modifier already on a unit will hold it for (`Unit.HoldsAhead`). */
interface IHoldAhead {
	/** Game time the hold comes. */
	From: number
	/** Game time it ends. */
	Until: number
	/** The unit states it puts the unit in, a mask as `Unit.UnitStateMask` has it. */
	States: bigint
}
