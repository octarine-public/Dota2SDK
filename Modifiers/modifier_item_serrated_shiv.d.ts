// AUTO-GENERATED - do not edit.
/**
 * Serrated Shiv: on a `proc_chance` chance of each attack begun off its cooldown, `hp_dmg` percent
 * of the target's current health as physical damage on top, `hp_dmg_rosh` damage at Roshan.
 */
declare class modifier_item_serrated_shiv extends AttackProcModifier {
	/** Whether it is ready depends on the attacks before. */
	public get CountsHits(): boolean
	/** Its damage on its chance, at the attack's Item Potency (`Unit.AttackPotencyOn`); none at a building. */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
	public get IsPurgable(): boolean
}
