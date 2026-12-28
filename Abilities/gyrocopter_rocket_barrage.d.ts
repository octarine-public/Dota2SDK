// AUTO-GENERATED - do not edit.
declare class gyrocopter_rocket_barrage extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/** Nothing of it lies on an enemy but its rockets' damage: its data marks the buff that fires them. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
	/**
	 * The rockets while it lasts (`barrage_duration`): one each `rocket_interval`, the first a
	 * rocket after the cast, the last as it ends, `rocket_damage` each at a unit it picks
	 * (`TickChance`); none after a unit walks out of `radius`.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * Fills `out` with the rockets a Homing Missile fires as it flies, with Aghanim's Shard, each at
	 * the unit in question by the chance `chance`: the same rockets, for as long as it flies.
	 */
	public MissileTicks(out: DamageTicks, level: number, chance: number): boolean
	/**
	 * Chance a rocket strikes `target` where it stands: each picks one of the enemy heroes and
	 * creeps within `radius` of Gyrocopter and their hull at random - surely the one alone there.
	 */
	public TickChance(target: Unit, _tick: number): number
}
