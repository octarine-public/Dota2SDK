// AUTO-GENERATED - do not edit.
/**
 * Wrath of Nature: from anywhere, it jumps over the visible enemies, the one nearest where it is
 * cast at first. With Aghanim's Scepter each hit also roots and disarms the unit
 * (`modifier_furion_sprout_entangle`), the first for `scepter_min_entangle_duration`, longer each
 * jump on.
 */
declare class furion_wrath_of_nature extends Ability {
	public GetBaseDamageForLevel(level: number): number
	public get CastRange(): number
	/** It goes on from a unit to the next `jump_delay` after. */
	public get JumpDelay(): number
	/** Anywhere on the map. */
	public get JumpRadius(): number
	/** `max_targets` units in all. */
	public get JumpCount(): number
	/** Each hop deals `damage_percent_add` percent more than the one before. */
	public JumpDamageShare(hop: number): number
	public get AppliesUnitState(): bigint
}
