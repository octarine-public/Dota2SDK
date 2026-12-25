// AUTO-GENERATED - do not edit.
/**
 * Monkey King Bar: its damage and attack speed, and `bonus_chance_damage` magical damage on a
 * `bonus_chance` chance of each attack, `bonus_chance_damage_illu` from an illusion.
 */
declare class modifier_item_monkey_king_bar extends AttackProcModifier {
	/** The magical damage on its chance, at the attack's Item Potency (`Unit.AttackPotencyOn`); none at a building. */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
	public get IsPurgable(): boolean
}
