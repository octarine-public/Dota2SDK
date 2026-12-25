// AUTO-GENERATED - do not edit.
/** Ravage on a unit: it stuns at once, and hurts as the unit comes down from the toss. */
declare class modifier_tidehunter_ravage extends Modifier implements IDisable, IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
	/** Ravage's damage, `TossTime` after the unit was struck. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public get IsStunDebuff(): boolean
}
