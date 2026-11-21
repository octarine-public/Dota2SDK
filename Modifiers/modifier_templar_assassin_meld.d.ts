// AUTO-GENERATED - do not edit.
declare class modifier_templar_assassin_meld extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * Meld has no time of its own (`Duration` -1): it lasts till her swing, a step or a cast ends
	 * it. Read by its duration, it would end as it began, and a cast given after it would go before
	 * the swing and end it.
	 */
	public get DieTime(): number
	public get IsPurgable(): boolean
}
