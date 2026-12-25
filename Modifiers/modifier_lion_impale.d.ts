// AUTO-GENERATED - do not edit.
/** Earth Spike on a unit: it stuns at once, and hurts as the unit comes down from the toss. */
declare class modifier_lion_impale extends Modifier implements IDebuff, IDisable {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
	/** Earth Spike's damage, `lion_impale.TossTime` after the unit was struck. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public get IsStunDebuff(): boolean
}
