// AUTO-GENERATED - do not edit.
/** Unleash's flurry on Marci: its stacks are the attacks it has left, and the last one sends the pulse. */
declare class modifier_marci_unleash_flurry extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** Each attack takes a stack, so the swings ahead are not alike. */
	public get CountsHits(): boolean
	/**
	 * The pulse the flurry's last attack sends round the unit Marci is at, `pulse_damage` to each of
	 * her enemies within `pulse_radius` of it, as that attack lands or misses.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
