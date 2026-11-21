// AUTO-GENERATED - do not edit.
/**
 * A barracks (`CDOTA_BaseNPC_Barracks`). Sets `IsBarrack`, answers a `RingRadius` of 140 and a
 * `HealthBarSize` of its own; `IsRanged` holds for a ranged barracks of either team, its unit
 * name `npc_dota_goodguys_range_rax_*` or `npc_dota_badguys_range_rax_*`.
 */
declare class Barrack extends Building {
	public readonly Index: number
	public get RingRadius(): number
	public get IsRanged(): boolean
}
