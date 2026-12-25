// AUTO-GENERATED - do not edit.
/**
 * Normal Punch on Dark Seer: off cooldown his attack on a hero deals up to `max_damage` more and
 * stuns it for up to `max_stun`, the more the farther he went over the last `recent_duration`.
 */
declare class modifier_dark_seer_normal_punch extends Modifier {
	public PostDataUpdate(): void
	/** Off cooldown one of his attacks alone punches. */
	public get CountsHits(): boolean
	public SwingStun(target: Unit): number
	/** The punch by the way he has behind him now. */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
}
