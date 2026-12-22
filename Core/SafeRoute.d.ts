// AUTO-GENERATED - do not edit.
/**
 * The way a unit gets to a goal round the threats on their way (`Unit.SafeRoute`), as far as its
 * next stretch: where to walk now, when to set off, and what waits at the end. It is worked out
 * for the threats and the unit as they were, so a script asks for it anew as they move on.
 * @example
 * const route = hero.SafeRoute(boss.Position, reach, hero.AttackPoint)
 * if (route?.Due) {
 * 	hero.MoveTo(route.Next)
 * }
 */
declare class SafeRoute {
	/** The spot to walk straight to first; where the unit stands for one that has nowhere to go. */
	public readonly Next: Vector3
	/**
	 * Game time the order to walk to `Next` is due: now, or later when something has to go by
	 * first; `Infinity` for a unit already at the end of its way.
	 */
	public readonly SetsOff: number
	/** Game time the unit goes on from `Next`; `Infinity` when the way ends there. */
	public readonly Leaves: number
	/** The spot the way ends at: the middle of a grid cell. */
	public readonly Position: Vector3
	/** Game time the unit gets to `Position`. */
	public readonly Arrival: number
	/**
	 * Game time the order to leave where the unit stands now is due by for it to stay unharmed,
	 * its turn counted: how long it may still fight there. `Infinity` for a spot no threat on its
	 * way comes to.
	 */
	public readonly LeaveBy: number
	/** Whether `Position` is within the reach asked for; otherwise it is the nearest to the goal the unit gets unharmed. */
	public readonly Reaches: boolean
	/** `Unit.SafeRoute` makes them. */
	constructor(
	/** The spot to walk straight to first; where the unit stands for one that has nowhere to go. */
	Next: Vector3, 
	/**
	 * Game time the order to walk to `Next` is due: now, or later when something has to go by
	 * first; `Infinity` for a unit already at the end of its way.
	 */
	SetsOff: number, 
	/** Game time the unit goes on from `Next`; `Infinity` when the way ends there. */
	Leaves: number, 
	/** The spot the way ends at: the middle of a grid cell. */
	Position: Vector3, 
	/** Game time the unit gets to `Position`. */
	Arrival: number, 
	/**
	 * Game time the order to leave where the unit stands now is due by for it to stay unharmed,
	 * its turn counted: how long it may still fight there. `Infinity` for a spot no threat on its
	 * way comes to.
	 */
	LeaveBy: number, 
	/** Whether `Position` is within the reach asked for; otherwise it is the nearest to the goal the unit gets unharmed. */
	Reaches: boolean)
	/** Whether the walk to `Next` has to be ordered now. */
	public get Due(): boolean
}
