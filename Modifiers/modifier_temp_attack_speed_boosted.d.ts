// AUTO-GENERATED - do not edit.
/** Echo Strike's haste, Echo Sabre's and Harpoon's: from the attack that set it off to the next one. */
declare class modifier_temp_attack_speed_boosted extends Modifier {
	/** Attack speed it adds; no item's data says. */
	public static readonly Haste = 500
	/**
	 * Seconds after an attack of `unit` that sets it off lands that the next one does: the longer
	 * of the attack point then under way and the hastened interval, and the hastened attack point.
	 */
	public static NextAfter(unit: Unit): number
	/** Its haste is for one attack, so the swings ahead are not alike. */
	public get CountsHits(): boolean
	public get IsPurgable(): boolean
}
