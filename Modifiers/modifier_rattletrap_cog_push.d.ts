// AUTO-GENERATED - do not edit.
/** The throw of a cog of Power Cogs, whose damage comes as it ends. */
declare class modifier_rattletrap_cog_push extends Modifier implements IDebuff, IDisable {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
	/** The cog's damage and the mana it burns, as the throw ends. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public get IsStunDebuff(): boolean
}
