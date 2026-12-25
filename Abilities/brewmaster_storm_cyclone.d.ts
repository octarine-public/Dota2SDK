// AUTO-GENERATED - do not edit.
/**
 * Cyclone, the Storm spirit's: its target is invulnerable and does nothing in the air, and takes
 * `landing_damage` as it comes down.
 */
declare class brewmaster_storm_cyclone extends Ability {
	/** The cyclone lifts a hero for `duration_hero`, any other unit for `duration_unit`. */
	public GetAppliedDuration(target: Unit): number
	public get AppliesUnitState(): bigint
	/** The target takes `landing_damage` magical damage as the cyclone sets it down. */
	public DamageOverTime(out: DamageTicks, level: number, target?: Unit): boolean
}
