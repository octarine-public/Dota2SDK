// AUTO-GENERATED - do not edit.
/**
 * Coup de Grace: each hit of Phantom Assassin has a `crit_chance` chance to give her Deadly Focus
 * (`modifier_phantom_assassin_mark_of_death`), which makes her next hit a crit.
 */
declare class modifier_phantom_assassin_coupdegrace extends Modifier {
	/** Her next hit has the Focus on her or none, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/** The crit of any hit past her next: the hit before it may bring the Focus. */
	public SwingProc(target: Unit, started: boolean, out: ISwingProc): boolean
}
