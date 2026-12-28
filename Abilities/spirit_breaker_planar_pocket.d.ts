// AUTO-GENERATED - do not edit.
/**
 * Planar Pocket, of Aghanim's Shard: for `duration` the spells his enemies cast at the hero he casts
 * it at go at Spirit Breaker instead, while the two stand within `break_distance` of each other.
 */
declare class spirit_breaker_planar_pocket extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/** Spirit Breaker takes the spells cast at the hero it stands on. */
	public get BlocksTargetedSpells(): boolean
	/** It stands on the hero its `duration`. */
	public GuardDuration(_target: Unit): number
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
