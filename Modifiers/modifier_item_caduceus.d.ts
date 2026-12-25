// AUTO-GENERATED - do not edit.
/**
 * Caduceus on its bearer, for its Empower Spell: the bearer's next spell at an enemy deals
 * `bonus_spell_damage` more magical damage, then the enemy side waits `enemy_proc_cooldown`
 * (`modifier_item_caduceus_enemy_cooldown`).
 */
declare class modifier_item_caduceus extends EmpowerModifier {
	public get IsPurgable(): boolean
	/**
	 * Empower Spell: `bonus_spell_damage` of the item unless its enemy cooldown still runs at game
	 * time `time` or the parent is an illusion.
	 */
	public SpellBonusAt(time: number): number
}
