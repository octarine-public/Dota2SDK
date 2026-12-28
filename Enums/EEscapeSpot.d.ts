// AUTO-GENERATED - do not edit.
/**
 * The spot a cast that moves its caster takes it to out of what lands on it (`Unit.BlinkEscape`):
 * straight ahead first in each - the way it faces, no turn to take.
 */
declare enum EEscapeSpot {
	/** The nearest spot clear of it; of a cast that takes its time there, the one it is at first. */
	Nearest = 0,
	/** As far as the cast takes it. */
	Farthest = 1,
	/**
	 * The spot its double tap casts it to (`Ability.DoubleTapPoint`), such as Blink Dagger's
	 * toward the team's fountain, when that spot gets it clear; else as far as the cast takes it,
	 * or the nearest for one that pays for its way (`Ability.PaysForWay`).
	 */
	Home = 2
}
