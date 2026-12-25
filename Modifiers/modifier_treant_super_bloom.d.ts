// AUTO-GENERATED - do not edit.
/** Super Bloom on Treant Protector: a fixed speed, and his attacks splash round the unit they hit. */
declare class modifier_treant_super_bloom extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * The splash of his swings at another unit on `victim` within `splash_radius` of it
	 * (`Unit.SplashBlows`): `splash_pct` percent of his attack.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
