// AUTO-GENERATED - do not edit.
declare class modifier_faceless_void_timelock_freeze extends Modifier implements IDebuff, IDisable {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
	/** The second attack Faceless Void makes at its parent, Time Lock's `delay` after the bash. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public get IsStunDebuff(): boolean
}
