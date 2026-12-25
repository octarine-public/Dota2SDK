// AUTO-GENERATED - do not edit.
declare class modifier_enigma_malefice extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** The stuns of its instances yet to come, one every `tick_rate`. */
	public HoldsAhead(horizon: number, out: IHoldAhead[]): void
}
