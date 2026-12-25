// AUTO-GENERATED - do not edit.
/** Burrowstrike on a unit: it stuns at once, and hurts as the unit comes down from the toss. */
declare class modifier_sandking_impale extends Modifier implements IDebuff, IDisable {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
	/** Burrowstrike's damage, `burrow_anim_time` after the unit was struck. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public get IsStunDebuff(): boolean
}
