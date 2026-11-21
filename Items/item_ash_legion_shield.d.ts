// AUTO-GENERATED - do not edit.
/**
 * Ash Legion Shield's Shield Wall: a barrier taking `block_amount` physical damage off each of its
 * bearer's side within `block_radius` for `duration`, its bearer slowed by `slow` meanwhile.
 */
declare class item_ash_legion_shield extends Item {
	/** Its barrier goes on every unit of its bearer's side within its radius. */
	public get GuardsAllies(): boolean
	public get BarrierType(): DAMAGE_TYPES
	public GetBaseAOERadiusForLevel(level: number): number
	/** Its barrier keeps `block_amount` physical damage off each unit it goes on. */
	public BarrierOn(_target: Unit): number
	/** Its barrier stands `duration`. */
	public GuardDuration(_target: Unit): number
}
