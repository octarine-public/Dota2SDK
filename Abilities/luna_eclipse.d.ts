// AUTO-GENERATED - do not edit.
declare class luna_eclipse extends Ability implements INuke {
	/**
	 * Eclipse rains Lucent Beams on the enemies around Luna: a nuke of her area, though its data
	 * names allies its targets. Read by that, it would be a buff on her held for her attack range:
	 * cast after Lucent Beam, and nearer the target than its radius needs.
	 */
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The beams: `beams` of them, `beam_interval` apart, the first as it is cast, each Lucent Beam's
	 * damage (`TickBonus`) at a unit it picks (`TickChance`); none after a unit walks out of
	 * `radius`. Each interval is counted anew from the beam before, so it runs half a server tick
	 * longer on average.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** A beam strikes for Lucent Beam's damage. */
	public TickBonus(target: Unit): number
	/**
	 * Chance the beam `tick` strikes `target` where it stands: each picks one of the enemy heroes
	 * and creeps within `radius` of the unit Eclipse is on (`CentreFor`) at random, none more than
	 * `hit_count` times - the one alone there surely by its `hit_count`, then none.
	 */
	public TickChance(target: Unit, tick: number): number
	/**
	 * With the Scepter, a unit target: Eclipse is cast at a unit, an ally or Luna herself, its
	 * beams following it. The game takes a cast at a point 2500 away as well, which this mask
	 * leaves out.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
}
