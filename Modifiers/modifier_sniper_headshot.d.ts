// AUTO-GENERATED - do not edit.
/** Headshot on Sniper: `damage` more, physical, on a `proc_chance` chance of each attack. */
declare class modifier_sniper_headshot extends Modifier {
	/** Attack damage of a Headshot, `damage` at its level; 0 while Break has it off. */
	public get AttackDamageBonus(): number
	/**
	 * `damage` through `target`'s armor on its chance; none from an illusion, nor under Take Aim, whose
	 * sure Headshot the attack damage has already.
	 */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
}
