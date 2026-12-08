// AUTO-GENERATED - do not edit.
/**
 * Bash on Roshan: on a `bash_chance` chance of each attack, `bonus_damage` more in the blow and
 * a stun of `stun_duration`.
 */
declare class modifier_roshan_bash extends Modifier {
	/** A chance bash counts as it may: `stun_duration`, none while Roshan is broken. */
	public SwingStun(target: Unit): number
	/** The bash's damage on its `bash_chance` chance: `bonus_damage`, physical as the attack it comes in. */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
}
