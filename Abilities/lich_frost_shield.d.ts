// AUTO-GENERATED - do not edit.
declare class lich_frost_shield extends Ability {
	/**
	 * Seconds from the moment the shield is laid to its first strike; the next come `interval`
	 * apart. The ability's data does not say.
	 */
	public static readonly FirstStrikeAfter = 0.1
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The shield's ice strikes the enemies within `radius` of the unit it is on while it lasts
	 * (`duration`): `damage` each `interval`, the first `FirstStrikeAfter` after it is laid, none
	 * as it ends; none after a unit walks out.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * The shield keeps `damage_reduction` percent of each attack of an enemy hero off the unit it is
	 * cast at as long as it lasts: a barrier with no end taking that share (`BarrierShare`) of
	 * attacks alone (`BarrierOfAttacks`).
	 */
	public BarrierOn(_target: Unit): number
	public get BarrierShare(): number
	/** A spell's damage comes through it. */
	public get BarrierOfAttacks(): boolean
	/** It stands `duration`. */
	public GuardDuration(_target: Unit): number
}
