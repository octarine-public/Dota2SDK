// AUTO-GENERATED - do not edit.
/**
 * A flag of a GridNav cell as the number of its bit, not a mask: test what
 * `GridNav.GetCellFlagsForPos` returns with `flags.hasBit(GridNavCellFlags.Tree)`.
 */
declare const enum GridNavCellFlags {
	Walkable = 0,
	Tree = 1,
	MovementBlocker = 2,
	Unused = 3,
	InteractionBlocker = 4,
	UnitBlocking = 5
}
