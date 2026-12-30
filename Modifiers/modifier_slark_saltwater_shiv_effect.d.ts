// AUTO-GENERATED - do not edit.
/**
 * Saltwater Shiv's steal: `ms_steal` move speed, `regen_steal` health regeneration and
 * `health_rest_steal` percent of health restoration, gained on Slark and lost on the enemy he hit.
 */
declare class modifier_slark_saltwater_shiv_effect extends Modifier implements IDebuff, IBuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public IsDebuff(): this is IDebuff
}
