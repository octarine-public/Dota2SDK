// AUTO-GENERATED - do not edit.
declare class modifier_juggernaut_blade_dance extends Modifier {
	/**
	 * Blade Dance's crit on a swing not begun: `blade_dance_crit_chance` of `blade_dance_crit_mult`;
	 * a begun one shows its crit in its animation (`GetCriticalStrikeBonus`).
	 */
	public SwingProc(_target: Unit, started: boolean, out: ISwingProc): boolean
	/** `blade_dance_lifesteal` percent of what his crits deal, by his talent. */
	public HealFromBlow(healed: Unit, dealer: Unit, target: Unit, damage: number, ability?: Ability): number
}
