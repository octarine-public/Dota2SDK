// AUTO-GENERATED - do not edit.
/**
 * On Bristleback while he empties his back with the Scepter: from `activation_delay` on he sprays
 * `activation_num_quill_sprays` Quill Sprays, one each `activation_spray_interval`, at the enemies
 * within `activation_angle` degrees of straight behind him.
 */
declare class modifier_bristleback_active_conical_quill_spray extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** The sprays still to hit `victim`, behind him as he stands now. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
