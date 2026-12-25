// AUTO-GENERATED - do not edit.
/**
 * Unstable Concoction brewing in Alchemist's hands: not thrown `brew_explosion` after it began, it
 * goes off on him and on the enemies round him as the throw would, brewed in full.
 */
declare class modifier_alchemist_unstable_concoction extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	/**
	 * The damage of the brew thrown now: `max_damage` brewed `brew_time` long, a share of it
	 * before.
	 */
	public get RemainingDamage(): number
	/**
	 * The damage of the brew thrown `seconds` from now, it brewing on until then: `max_damage`
	 * times the share of `brew_time` brewed by then, all of it after - physical.
	 */
	public DamageAfter(seconds: number): number
	public IsBuff(): this is IBuff
	/** The brew going off in his hands within `horizon` seconds: the throw's damage and stun. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
