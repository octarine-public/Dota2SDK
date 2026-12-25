// AUTO-GENERATED - do not edit.
/** The impale of Kazurai Katana, which holds its bearer until Kez strikes a second time. */
declare class modifier_kez_katana_shard_debuff extends Modifier implements IDebuff, IDisable {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	/** The second strike as the hold ends: Kez's attack and a part of the bleeding (`kez_kazurai_katana.BurstOn`). */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public IsDebuff(): this is IDebuff
	public IsDisable(): this is IDisable
}
