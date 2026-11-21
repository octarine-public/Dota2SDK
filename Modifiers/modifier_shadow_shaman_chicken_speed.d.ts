// AUTO-GENERATED - do not edit.
declare class modifier_shadow_shaman_chicken_speed extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * Move speed bonus it gives in percent, Fowl Play's `movespeed_bonus_pct` at its level, paired
	 * with whether it is switched off: never.
	 */
	public GetMoveSpeedBonusPercentage(): [number, boolean]
	public get IsPurgable(): boolean
}
