// AUTO-GENERATED - do not edit.
/** Shukuchi on Weaver: he hurts each enemy he passes within the ability's radius, once a run. */
declare class modifier_weaver_shukuchi extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * The hurt of `victim` as Weaver comes to it within `horizon` seconds, both on their way: whole at
	 * the highest roll, by how likely he keeps his course till then at the average, none at the
	 * lowest - he may turn off.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
