// AUTO-GENERATED - do not edit.
/**
 * Lil' Shredder on Snapfire: each of her next attacks, as many as it has stacks, deals `damage` and
 * `damage_pct` percent of her average attack in place of the attack's own damage, and with
 * `extra_targets` goes at that many other units in reach too.
 */
declare class modifier_snapfire_lil_shredder_buff extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** Each attack takes a stack, so each swing ahead is read on its own. */
	public get CountsHits(): boolean
	/**
	 * The extra attack each of her next attacks at another unit sends at `victim`, until it is
	 * launched; at the highest roll alone while more units stand in reach than it goes at.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
