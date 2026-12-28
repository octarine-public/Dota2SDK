// AUTO-GENERATED - do not edit.
declare class tiny_avalanche extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The rocks deal its damage only as they fall: `tick_count` of them each `tick_interval`, the
	 * first as it lands, `avalanche_damage` split among them - each stunning `stun_duration`, so a
	 * unit caught does not walk out.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * A circle, not a line: the avalanche flies to the point it was cast at and crushes around it
	 * there.
	 */
	public get SkillShotType(): ESkillShotType
	/** Each fall of the rocks stuns whoever is under them, from the first to the last. */
	public StandsFor(_states: bigint): number
	public get AppliesUnitState(): bigint
}
