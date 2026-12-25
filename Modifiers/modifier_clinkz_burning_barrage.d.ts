// AUTO-GENERATED - do not edit.
/**
 * On Clinkz while he channels Burning Barrage: an arrow leaves him the way he faces as it comes on
 * and each `clinkz_burning_barrage.WaveEvery` after, `wave_count` in all.
 */
declare class modifier_clinkz_burning_barrage extends Modifier implements IBuff, IChannel {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ChannelModifierName: string
	/** The arrows not yet loosed at `victim`, in their line as he faces now; one in flight is its own threat. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public IsBuff(): this is IBuff
	public IsChannel(): this is IChannel
	public get IsPurgable(): boolean
}
