// AUTO-GENERATED - do not edit.
/**
 * Noxious Plague's spread on the unit it was cast at, beside its damage and slow
 * (`modifier_venomancer_noxious_plague_primary`): as it ends (its time out, a dispel or the
 * unit's death), the plague spreads to the unit's allies within `debuff_radius`.
 */
declare class modifier_venomancer_noxious_plague_contagious extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
}
