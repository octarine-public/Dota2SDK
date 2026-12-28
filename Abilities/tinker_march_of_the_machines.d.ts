// AUTO-GENERATED - do not edit.
/** March of the Machines: robots walk across an area, each bursting on the first enemy in its way. */
declare class tinker_march_of_the_machines extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** A robot hits with `collision_radius`: the march's `radius` is the width its robots set out across. */
	public get ProjectileRadius(): number
	/** A robot flies no wider at its end. */
	public get ProjectileEndRadius(): number
	/**
	 * The robots of a march cast at the unit: `machines_per_sec` a second for `duration`. Each sets
	 * out from the back of the march, `radius` behind the point it is cast at, along a lane of its
	 * own across its width, and bursts for `damage` on the first enemy in its way. A tick stands for
	 * `RobotsATick` of them, by the chance one of these reaches the unit (`TickChance`), the first
	 * `radius` at `speed` after the cast.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** Its robots come one after another till the last has walked its way. */
	public get StrikesOnFor(): number
	/**
	 * Chance one of the robots of a tick runs into `target` in the march: the lanes that meet its hull
	 * (`collision_radius` to either side of it) out of the march's width, twice `radius`.
	 */
	public TickChance(target: Unit, _tick: number): number
}
