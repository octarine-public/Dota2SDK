// AUTO-GENERATED - do not edit.
/**
 * Strafe: attack speed and `attack_range_bonus` for `duration`. Its Skeleton Archers within
 * `strafe_skeleton_radius` get the range and `archer_attack_speed_pct` of the speed, those
 * summoned while it lasts too: the archers of a Skeleton Walk ended under it carry it.
 */
declare class clinkz_strafe extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_clinkz_strafe"
	public IsBuff(): this is IBuff
	public get AttackRangeBonus(): number
	/** Cast from Skeleton Walk, it keeps Clinkz hidden: the walk goes on. */
	public get KeepsInvisibility(): boolean
}
