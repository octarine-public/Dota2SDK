// AUTO-GENERATED - do not edit.
/** What a Watcher is doing (`Lantern.Phase`), as the game numbers it. */
declare const enum WatcherPhase {
	/** Turned off: nobody can take it for a while. */
	Off = 0,
	/** Free to take. */
	Neutral = 1,
	/** Nobody's, with a channel to take it under way. */
	Capturing = 2,
	/** Taken: gives its team vision. */
	Active = 3,
	/** Taken, with the other team's channel to turn it off under way. */
	Contested = 4
}
