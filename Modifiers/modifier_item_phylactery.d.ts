// AUTO-GENERATED - do not edit.
/**
 * Phylactery on its bearer, for its Empower Spell: the bearer's next spell at an enemy deals
 * `bonus_spell_damage` more magical damage, then the item's cooldown runs.
 */
declare class modifier_item_phylactery extends EmpowerModifier {
	/**
	 * Empower Spell: `bonus_spell_damage` of its item (Phylactery's or Khanda's) while the item's
	 * cooldown is over at game time `time`, and the parent no illusion; Phylactery's gives way to
	 * Khanda's beside it.
	 */
	public SpellBonusAt(time: number): number
	public get IsPurgable(): boolean
}
