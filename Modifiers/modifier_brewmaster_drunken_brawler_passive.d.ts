// AUTO-GENERATED - do not edit.
declare class modifier_brewmaster_drunken_brawler_passive extends Modifier {
	public get IsPurgable(): boolean
	public PostDataUpdate(): void
	/**
	 * The fire stance's crit on a swing not begun: `crit_multiplier` at `crit_chance`, a chance
	 * `brewed_up_bonus` percent greater while Brewed Up. A brewling shows no crit in its swing, so
	 * its may come on one begun too.
	 */
	public SwingProc(_target: Unit, started: boolean, out: ISwingProc): boolean
}
