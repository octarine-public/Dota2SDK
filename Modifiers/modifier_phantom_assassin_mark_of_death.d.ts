// AUTO-GENERATED - do not edit.
declare class modifier_phantom_assassin_mark_of_death extends Modifier implements IBuff, IDebuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly DebuffModifierName: string
	/** Her next hit takes the mark off and is the only sure crit. */
	public get CountsHits(): boolean
	public get ForceVisible(): boolean
	public IsBuff(): this is IBuff
	public IsDebuff(): this is IDebuff
	/**
	 * Crit in percent an attack at its parent gets from it, paired with whether it is switched off:
	 * never. Coup de Grace's `crit_bonus` when the parent is an enemy of the caster and the
	 * attacker (`params.SourceIndex`) is no building; 0 on the caster, and while the caster's
	 * passives are broken or its crits suppressed.
	 */
	public GetCriticalStrikeBonusTarget(params?: IModifierParams): [number, boolean]
	public get IsPurgable(): boolean
}
