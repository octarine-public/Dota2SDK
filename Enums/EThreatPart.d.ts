// AUTO-GENERATED - do not edit.
/**
 * Parts of what an effect does to a unit, as flags: what an answer to it takes off
 * (`Threat.Answer`) and what is left to come (`Threat.LeftOf`).
 */
declare enum EThreatPart {
	/** Nothing of it. */
	None = 0,
	/** Its damage: the blow and the damage over time it lays. */
	Damage = 1,
	/** The unit states it puts on: a stun, a hex, a taunt. */
	Hold = 2,
	/** The whole of it. */
	All = 3
}
