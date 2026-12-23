// AUTO-GENERATED - do not edit.
/**
 * A Watcher, one of the map's lanterns. `Team` stays neutral when a team takes it: `HolderTeam` is
 * the team it gives vision to. Out of sight it keeps the last phase the game sent.
 * @example
 * const seen =
 * 	watcher.HolderTeam === VisionSDK.EnemyTeam && VisionSDK.Sees(watcher, hero.Position)
 */
declare class Lantern extends Building {
	public readonly Index: number
	/** What the watcher is doing, as the game last sent it. */
	public Phase: WatcherPhase
	/**
	 * Game time the watcher was first seen as it is now; -1 until the game sends a phase. A held
	 * watcher coming under contest, or out of it, keeps the time it was taken.
	 */
	public PhaseSince: number
	/** Whether the change at `PhaseSince` was seen; `false` when it may have come earlier. */
	public IsPhaseStartSeen: boolean
	/** Whether the game sends the watcher's phase now. */
	public IsPhaseNetworked: boolean
	/**
	 * Seconds a watcher stays as this one is, counted from the change: how long it runs for the
	 * team that took it, or stays off. 0 for a phase that lasts until somebody comes.
	 */
	public get PhaseDuration(): number
	/** Whether the phase, out of sight now, must have run out since it was seen. */
	public get IsPhaseOver(): boolean
	/**
	 * The team the watcher gives vision to; `Team.None` when nobody holds it, or when the hold
	 * last seen must have run out.
	 */
	public get HolderTeam(): Team
}
