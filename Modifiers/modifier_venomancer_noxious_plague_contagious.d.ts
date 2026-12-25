// AUTO-GENERATED - do not edit.
/**
 * Noxious Plague's spread on the unit it was cast at, beside its damage and slow
 * (`modifier_venomancer_noxious_plague_primary`): as it ends (its time out, a dispel or the
 * unit's death), the plague flies to every ally of the unit within `debuff_radius`.
 */
declare class modifier_venomancer_noxious_plague_contagious extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** The impact on `victim` of the plague that flies on to it as this one ends in time. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
