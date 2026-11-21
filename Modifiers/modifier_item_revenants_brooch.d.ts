// AUTO-GENERATED - do not edit.
/**
 * Revenant's Brooch's Ghastly Strike: on a `crit_chance` chance of each attack at an enemy that is
 * no building, `crit_multiplier` percent of the attack's damage more as the item's magical damage.
 * It is a crit that leaves the attack's own damage as it is: suppressed crits suppress it.
 */
declare class modifier_item_revenants_brooch extends Modifier {
	public get IsPurgable(): boolean
	/**
	 * Its magical damage on its chance, taken of the attack's average roll, through `target`'s
	 * resistances.
	 */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
}
