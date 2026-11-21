// AUTO-GENERATED - do not edit.
declare class modifier_faceless_void_time_dilation_selfbuff extends Modifier implements IBuff {
	public readonly IsHidden: boolean
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * Move speed bonus it gives in percent, `self_movespeed_tooltip` for each stack, paired with
	 * whether it is switched off: never.
	 */
	public GetMoveSpeedBonusPercentage(): [number, boolean]
}
