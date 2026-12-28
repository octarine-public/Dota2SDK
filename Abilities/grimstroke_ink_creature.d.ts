// AUTO-GENERATED - do not edit.
declare class grimstroke_ink_creature extends Ability {
	/** The creature is a unit, no projectile a dodge takes. */
	public get Disjointable(): boolean
	/** The creature latches onto a unit invulnerable or out of the game too, though not cast at one. */
	public get KeptOffBy(): bigint
	/** An enemy's creature latched on `target` already is told by its debuff, not as one still to come. */
	public ReachesAt(target: Unit, time: number, pastBlock?: boolean): boolean
	public GetBaseSpeedForLevel(level: number): number
	public HomingContact(): number
	/**
	 * The creature latched on: `damage_per_second` over each `tick_interval` for `latch_duration`,
	 * the first as it latches, none as it ends, then `pop_damage` as it ends. The pop is counted as
	 * if no attack killed the creature first. The target's status resistance shortens it.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	public get AppliesUnitState(): bigint
}
