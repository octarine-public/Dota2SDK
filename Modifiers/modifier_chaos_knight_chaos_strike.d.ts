// AUTO-GENERATED - do not edit.
declare class modifier_chaos_knight_chaos_strike extends Modifier {
	/**
	 * Chaos Strike's crit on a swing not begun: `chance` of up to `crit_max`; a begun one shows its
	 * crit in its animation (`GetCriticalStrikeBonus`).
	 */
	public SwingProc(_target: Unit, started: boolean, out: ISwingProc): boolean
	/** `lifesteal` percent of what his crits deal. */
	public HealFromBlow(healed: Unit, dealer: Unit, target: Unit, damage: number, ability?: Ability): number
}
