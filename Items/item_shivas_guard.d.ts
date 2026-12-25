// AUTO-GENERATED - do not edit.
/**
 * Shiva's Guard: its blast spreads round the caster at `blast_speed` to `blast_radius`, going with
 * him, and deals each enemy it gets to `blast_damage` once. It shows as the particle it puts on him.
 */
declare class item_shivas_guard extends Item implements INuke {
	/** Its blast spreads out of the caster at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	public get DamageType(): DAMAGE_TYPES
	/** Its blast deals magical damage to the enemies it passes. */
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
