// AUTO-GENERATED - do not edit.
declare class modifier_gyrocopter_flak_cannon extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * The shots Gyrocopter's next attacks at another unit send `victim`, within `radius` of him: one
	 * leaves with each attack until the buff ends, `StackCount` at most, and flies at `projectile_speed`. It carries no
	 * proc. Those that left already are in `Unit.Prediction`.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
