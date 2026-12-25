// AUTO-GENERATED - do not edit.
/**
 * Multishot fired: `wave_count` waves evenly over the channel, an arrow of each at a unit in the
 * cone she faces.
 */
declare class modifier_drow_ranger_multishot extends Modifier implements IBuff, IChannel {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ChannelModifierName: string
	public IsBuff(): this is IBuff
	public IsChannel(): this is IChannel
	/** An arrow of each wave not fired yet at `victim` in the cone; those flying are threats of their own. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
