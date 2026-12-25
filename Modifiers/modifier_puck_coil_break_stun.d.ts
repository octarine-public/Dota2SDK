// AUTO-GENERATED - do not edit.
/** The stun of a Dream Coil broken: with the Scepter Puck goes on attacking the unit out of the coil's middle, at her whole attack rate. */
declare class modifier_puck_coil_break_stun extends Modifier implements IDebuff, IDisable {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
	public get IsStunDebuff(): boolean
	/** Puck's attacks still to be launched while the stun lasts. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
}
