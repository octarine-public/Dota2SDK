// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's Watcher's Gaze: the enemies within `radius` before its caster turn to stone
 * for `stone_duration` - the server sends STUNNED and FROZEN with
 * `modifier_medusa_stone_gaze_stone`, as measured in game.
 */
declare class item_watchers_gaze extends Item {
	public get AppliesUnitState(): bigint
	public GetBaseAOERadiusForLevel(level: number): number
}
