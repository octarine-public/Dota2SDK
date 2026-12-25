// AUTO-GENERATED - do not edit.
/**
 * Life Drain on a unit: one Pugna drains himself, or, with the Shard, one drained through his Nether
 * Ward (`ThroughWard`), which takes `shard_damage_pct_from_ward` percent of it.
 */
declare class modifier_pugna_life_drain extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
	/** Whether the drain comes out of a Nether Ward: Pugna drains the ward, which passes it on to the heroes round it. */
	public get ThroughWard(): boolean
	/** The drain's ticks, through a ward the smaller for it (`ThroughWard`). */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public get IsPurgable(): boolean
}
