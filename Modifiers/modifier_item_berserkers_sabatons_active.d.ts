// AUTO-GENERATED - do not edit.
/**
 * Mordiggian's Oath while it is on: `unholy_bonus_damage`, `unholy_bonus_armor`, phased movement
 * `phase_movement_speed` percent faster (`phase_movement_speed_range` for a ranged hero), a turn
 * rate of 1 for a melee hero, and `unholy_bonus_slow_resistance` slow resistance at full health,
 * falling with health to none. The armor comes once its strength is all in, as Unholy Strength's
 * (`item_armlet.UnholyArmorOn`).
 */
declare class modifier_item_berserkers_sabatons_active extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public get IsPurgable(): boolean
	public IsBuff(): this is IBuff
}
