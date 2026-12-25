// AUTO-GENERATED - do not edit.
/**
 * Roshan's Revenge Roar: `windup_time` after its cast it deals the enemies within `radius` `damage`
 * and `damage_growth` more for each whole minute of the game's clock, and disarms them.
 */
declare class roshan_revengeroar extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	/** The disarm is what it leaves on its enemies, for `disarm_duration`. */
	public get AppliesUnitState(): bigint
}
