// AUTO-GENERATED - do not edit.
/** When the server's look at a gate deals a tick, and where the gate moves then. */
type ETickGate = ETickGate.Past | ETickGate.Due | ETickGate.Since
declare namespace ETickGate {
	/** Past the gate's time, which moves an interval on: Firefly. */
	type Past = 0
	/** By the time an interval after the last tick, which the next is counted from: Sand Storm. */
	type Due = 1
	/** Once an interval has gone since the last tick, which the next is counted from: Rot. */
	type Since = 2
}
/**
 * The game times ticks land at when the server deals them through a gate of its own
 * (`DamageTicks.Gated`): it thinks every `think` seconds, 0 for every server tick, and a think that
 * finds the gate open (`ETickGate`) deals a tick and moves it. Each lands up to a think past its
 * due, by how the server's clock rounds at that cast, and one counted from the last tick puts those
 * after it off: Rot's burns, 0.2 s apart, come on the 7th, 13th, 20th and 26th tick.
 * @example
 * private readonly burnsAt = new GatedTicks(0.1)
 * // in its rule of damage over time
 * out.Gated = this.burnsAt
 */
interface GatedTicks {
	/**
	 * The game time each tick lands at, in turn from the first, of ticks laid at the game time
	 * `start` that end at the game time `end`, `interval` seconds of the gate apart, the game paused
	 * for `paused` ticks by now (`GameRules.TotalPausedTicks`): those up to the end, or some 15
	 * seconds from now. Reckoned once for a start; a pause amid them moves the ticks after it alone,
	 * a later end adds to them.
	 */
	Lay(start: number, end: number, interval: number, paused: number): readonly number[]
	/**
	 * Seconds the ticks set out for a start (`Lay`) run off those the server deals, as one seen
	 * landing at the game time `at` tells: a server tick, once two in a row landed that far off the
	 * same way - the start was seen a server tick off. One alone is news of it that came late.
	 */
	LagAt(at: number): number
}
