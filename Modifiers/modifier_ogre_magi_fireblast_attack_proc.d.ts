// AUTO-GENERATED - do not edit.
/**
 * Fireblast on Ogre Magi himself: with his talent a chance of `fireblast_proc` percent that his attack
 * blasts its target as it lands, no cooldown asked or started.
 */
declare class modifier_ogre_magi_fireblast_attack_proc extends Modifier {
	/** The blast's stun as it may come. */
	public SwingStun(target: Unit): number
	/** The blast's damage on its chance, Multicast's blasts after it left out. */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
}
