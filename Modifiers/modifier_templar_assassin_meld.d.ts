// AUTO-GENERATED - do not edit.
/**
 * Meld on Templar Assassin: the attack that ends it deals `bonus_damage` more and, with the talent,
 * stuns for `bash_duration`.
 */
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
	/** Meld goes with one attack, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/** `bash_duration`, the talent's, on the attack that ends Meld. */
	public SwingStun(target: Unit): number
	public get IsPurgable(): boolean
}
