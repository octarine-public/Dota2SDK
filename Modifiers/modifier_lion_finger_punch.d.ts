// AUTO-GENERATED - do not edit.
declare class modifier_lion_finger_punch extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** The cleaves of the fist's swings at another unit that catch `victim` (`Unit.CleaveBlows`). */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
