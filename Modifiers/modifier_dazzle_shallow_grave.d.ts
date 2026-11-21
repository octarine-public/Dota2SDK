// AUTO-GENERATED - do not edit.
/**
 * Shallow Grave on an ally of Dazzle's: it cannot die, and for each 10% of health it misses
 * (counted from its health in whole percents, as the game does) it gets
 * `attack_speed_per_missing_health` attack speed and `heal_amplify` percent more healing.
 */
declare class modifier_dazzle_shallow_grave extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	public PreventsDeath(_damageType: DAMAGE_TYPES): boolean
	public get IsPurgable(): boolean
}
