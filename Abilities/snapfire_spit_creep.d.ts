// AUTO-GENERATED - do not edit.
declare class snapfire_spit_creep extends Ability {
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * A circle, not a line, by the game data as for Mortimer Kisses (not checked in the game): the
	 * creep is lobbed to the point it was spat at and stuns around it there. The game keeps a lob
	 * between `min_lob_travel_time` and `max_lob_travel_time`, which a flight at
	 * `projectile_speed` does not.
	 */
	public get SkillShotType(): ESkillShotType
	public GetBaseAOERadiusForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
