// AUTO-GENERATED - do not edit.
/** Tree Grab: the tree in Tiny's hands, for as many of his attacks as it has stacks. */
declare class modifier_tiny_tree_grab extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	/** Attack damage the tree in hand adds, `bonus_damage` at its level. */
	public CachedDamage: number
	public IsBuff(): this is IBuff
	/**
	 * The splash of his swings at another unit that catches `victim` (`Unit.SplashBlows`), for as many
	 * as the tree lasts: `splash_pct` percent of his attack.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
