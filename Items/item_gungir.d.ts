// AUTO-GENERATED - do not edit.
declare class item_gungir extends Item {
	public GetBaseAOERadiusForLevel(level: number): number
	/** The root it lays on the units in its area. */
	public get AppliesUnitState(): bigint
	/**
	 * A circle, not a line: the cast takes every enemy within the radius of its point and sends
	 * each a projectile from the caster that roots it on arrival, the hit coming with that flight.
	 * Read as a line, its flight would end a radius and the target's hull short of the point,
	 * early, and take a unit anywhere along the way.
	 */
	public get SkillShotType(): ESkillShotType
	public GetBaseSpeedForLevel(_level: number): number
}
