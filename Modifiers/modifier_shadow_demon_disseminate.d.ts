// AUTO-GENERATED - do not edit.
/**
 * Disseminate on a unit of either side: `damage_reflection_pct` percent of each hurt it takes, but
 * for one reflected, comes on every enemy of Shadow Demon's within `radius` of it, itself among them.
 */
declare class modifier_shadow_demon_disseminate extends Modifier implements IBuff, IDebuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly DebuffModifierName: string
	/** The share of each hurt on its bearer, an enemy of Shadow Demon's, that comes on it once more. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	/** The share of each hurt on its bearer, of either side, that comes on `victim` near it. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/** A debuff on an enemy of Shadow Demon's; on an ally it turns the damage it takes on its foes. */
	public IsDebuff(): this is IDebuff
	public IsBuff(): this is IBuff
}
