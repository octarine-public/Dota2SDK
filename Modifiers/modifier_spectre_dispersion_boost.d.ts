// AUTO-GENERATED - do not edit.
declare class modifier_spectre_dispersion_boost extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	/**
	 * Dispersion's `activation_bonus_pct` at its level: the percent by which the boost raises the
	 * share of damage Dispersion turns back (`damage_reflection_pct`).
	 */
	public CachedDamageReflection: number
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	public get IsPurgable(): boolean
}
