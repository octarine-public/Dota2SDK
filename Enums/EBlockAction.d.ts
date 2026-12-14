// AUTO-GENERATED - do not edit.
/** What a blocker does for a tick of a body block (`BlockOrder.Action`). */
declare enum EBlockAction {
	/** It has no place it can reach in time: the script uses it as it would without a block. */
	Free = 0,
	/** It stands: a stop when it is walking, nothing when it stands already. */
	Hold = 1,
	/** It walks to `BlockOrder.Point`. */
	Move = 2
}
