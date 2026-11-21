// AUTO-GENERATED - do not edit.
declare class modifier_venomancer_noxious_plague_primary extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/**
	 * No dispel takes the damage and the slow off; the spread beside them
	 * (`modifier_venomancer_noxious_plague_contagious`) is dispellable.
	 */
	public get IsPurgable(): boolean
}
