// AUTO-GENERATED - do not edit.
/**
 * Brick, tossed at an enemy: it flies at `projectile_speed` and deals `damage`, after taking
 * `barrier_damage` off the target's barriers.
 */
declare class item_brick extends Item implements INuke {
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
