// AUTO-GENERATED - do not edit.
/** The count of Psionic Traps on Templar Assassin. */
declare class modifier_templar_assassin_psionic_trap_counter extends Modifier {
	public get ForceVisible(): boolean
	/**
	 * The blow of a trap she springs as she arrives at it, on `victim` within a trap of hers: Psionic
	 * Projection's `extra_damage` as its channel ends. At the highest roll alone: which trap she goes
	 * to does not show.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
