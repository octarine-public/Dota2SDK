// AUTO-GENERATED - do not edit.
/**
 * Time Walk under way: with Aghanim's Scepter Faceless Void bashes by Time Lock every enemy within
 * the ability's `radius` of where he comes to.
 */
declare class modifier_faceless_void_time_walk extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public get IsPurgable(): boolean
	/** The bash as he comes by `victim`, dealing nothing itself, and the second attack it brings. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
