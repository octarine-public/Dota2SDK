// AUTO-GENERATED - do not edit.
declare class modifier_kez_raptor_dance_immune extends Modifier implements IBuff, IChannel {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ChannelModifierName: string
	public IsBuff(): this is IBuff
	public IsChannel(): this is IChannel
	/**
	 * The strikes still to come at `victim` within `radius` of Kez, who carries them with him, once
	 * the cast that began with this tells of them no more.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
