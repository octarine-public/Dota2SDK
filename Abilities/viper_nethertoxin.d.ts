// AUTO-GENERATED - do not edit.
declare class viper_nethertoxin extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * A circle, not a line: the toxin flies to the point it was cast at and pools around it there.
	 * Read as a line, its flight would end a radius and the target's hull short of the point, and
	 * the pool would be expected before it comes.
	 */
	public get SkillShotType(): ESkillShotType
	/**
	 * The toxin hurts the units within `radius` while it lasts: each half second, the first half a
	 * second after it lands or the unit comes in, `min_damage` a second at first, rising evenly to `max_damage` over
	 * `max_duration` from then, and on for half a second after a unit walks out; the half second is
	 * the server's own, not in the data.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
