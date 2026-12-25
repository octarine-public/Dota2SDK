// AUTO-GENERATED - do not edit.
/**
 * Celestial Quiver: the attack it fires on adds `bonus_damage` magical damage (the ability's, so
 * spell amplification raises it) and `bonus_potency` to its Item Potency. It fires on an attack on
 * an enemy that is not a building while a charge is left and autocast is on; never an illusion's.
 */
declare class modifier_mirana_celestial_quiver extends Modifier {
	/** Each attack takes a charge as it begins, so each ahead is read on its own. */
	public get CountsHits(): boolean
}
