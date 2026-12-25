// AUTO-GENERATED - do not edit.
/**
 * Harpoon's Echo Strike, on a cooldown of its own, `passive_cooldown`, that shows as
 * `modifier_item_harpoon_internal_cd`; the item's is its active's.
 */
declare class modifier_item_harpoon_echosabre_component extends Modifier {
	/**
	 * Echo Strike: the attack after the first off the cooldown comes at once
	 * (`modifier_temp_attack_speed_boosted`); none from an illusion, at an ally or at range.
	 */
	public AttackRepeatRule(target: Unit, out: IAttackRepeat): boolean
	public get IsPurgable(): boolean
}
