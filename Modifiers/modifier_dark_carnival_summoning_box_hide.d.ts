// AUTO-GENERATED - do not edit.
/**
 * Keeps a Dark Carnival enemy hidden in the summoning box it comes out of: stunned, invulnerable
 * and out of the game, with no end the game sends. Its `Duration` runs to the end of its box, the
 * `modifier_dark_carnival_summoning_box` thinker of its wave (made at its `CreationTime`) nearest
 * its parent, so the unit's states (`Unit.StateUntil`), what it can do (`Unit.LostUntil`) and its
 * invulnerability end as the box opens; with no box of its wave in sight it keeps the game's none.
 * @example
 * const comesOutAt = creep.InvulnerableUntil
 */
declare class modifier_dark_carnival_summoning_box_hide extends Modifier {
	public get Duration(): number
}
