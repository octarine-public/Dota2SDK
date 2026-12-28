// AUTO-GENERATED - do not edit.
declare class disruptor_static_storm extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	/** The storm's silence lands on a unit in a cyclone too; its pulses hurt it only once it is out. */
	public get KeptOffBy(): bigint
	/**
	 * The storm's `pulses` over its `duration`, evenly apart, at the units within `radius`: the first
	 * one a pulse after the cast goes off and none as it ends. Pulse `k`, counted from 1, deals
	 * `damage_max` times `k` times `PulseShare` over `pulses`; none after a unit walks out.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The storm silences whoever is in it until it ends. */
	public StandsFor(_states: bigint): number
	public get AppliesUnitState(): bigint
}
