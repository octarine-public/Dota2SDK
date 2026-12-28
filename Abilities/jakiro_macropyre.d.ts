// AUTO-GENERATED - do not edit.
declare class jakiro_macropyre extends Ability {
	public get DamageType(): DAMAGE_TYPES
	public get AbilityImmunityType(): SPELL_IMMUNITY_TYPES
	/**
	 * The fire burns the units on its path while it lasts: `damage` a second over each
	 * `burn_interval`, the first a `burn_interval` after it lands or the unit comes in. Each lays a burn on the unit for
	 * `linger_duration` more, its own time (`Modifier.DamageUntil`); a unit walking out before the
	 * first is not burnt at all.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** How far the fire reaches to each side of its path: half the `path_width` its area is told by. */
	public get Radius(): number
	/**
	 * The fire lies whole and stays from the moment it lands: circles in a row as far as its cast
	 * range, the first a step from where it starts, no two farther apart than their radius.
	 */
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	/** The fire lies down its whole path at once: a line without a projectile. */
	public get SkillShotType(): ESkillShotType
}
