// AUTO-GENERATED - do not edit.
declare class modifier_queenofpain_shadow_strike extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	public PostDataUpdate(): void
	/**
	 * With the Scepter the poison ends in a Scream of Pain out of its bearer, a hero, that strikes the
	 * bearer itself too as the poison goes.
	 */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	/** The scream as it gets to `victim`, an enemy of Queen of Pain's within its reach of the bearer. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
