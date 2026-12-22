// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's Arcanist's Armor: a barrier taking `barrier_block` damage off each ally
 * within `barrier_radius` for `barrier_duration`, turning `active_reflection_pct` percent of what
 * it takes back on the attacker.
 */
declare class item_dc_arcanists_armor extends Item {
	/** Its barrier goes on every ally within its radius. */
	public get GuardsAllies(): boolean
	public get BarrierType(): DAMAGE_TYPES
	public GetBaseAOERadiusForLevel(level: number): number
	/** Its barrier keeps `barrier_block` damage off each unit it goes on. */
	public BarrierOn(_target: Unit): number
	/** Its barrier stands `barrier_duration`. */
	public GuardDuration(_target: Unit): number
}
