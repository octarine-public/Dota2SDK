// AUTO-GENERATED - do not edit.
declare class sandking_epicenter extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The pulses after the cast point: `epicenter_pulses` of them, `epicenter_damage` each at the
	 * units within its radius (`TickChance`). `AbilityDuration` shared out among them is the least
	 * between two: one goes off at the game's first look (`ThinkInterval`) from then. One due right
	 * on a look misses it where the game's time, a 32-bit float, rounds up past it.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * Whether the pulse `tick` reaches `target` where it stands: within the base radius of Sand King
	 * and `epicenter_radius_increment` more for each pulse before it, and the unit's hull.
	 */
	public TickChance(target: Unit, tick: number): number
}
