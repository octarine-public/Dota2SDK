// AUTO-GENERATED - do not edit.
/**
 * Zombie Bite learnt by Undying (`undying_bite`), in Flesh Golem or out of it: an attack from
 * farther off, `damage` stronger. The game does not tell of a bite before its swing begins.
 */
interface modifier_undying_bite extends Modifier {
	/** The bite rides one swing a cooldown, so each swing ahead is read on its own. */
	get CountsHits(): boolean
	/** `bonus_attack_range` of a bite an enemy may begin now. */
	get SwingReach(): number
	/**
	 * The bite an enemy Undying may make of the first of his swings at a hero that finds it ready; a
	 * swing begun is one for sure when the bite's cooldown began with it, else none.
	 */
	SwingProc(target: Unit, started: boolean, out: ISwingProc): boolean
}
