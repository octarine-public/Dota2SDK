// AUTO-GENERATED - do not edit.
declare class earthshaker_echo_slam extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * The slam's initial damage, its Aftershock's at a unit near Earthshaker, and the echoes at
	 * `target` (`EchoesAt`), counted as the slam lands; `echo_slam_echo_damage` alone for an echo of
	 * an enemy's slam already on its way to `target`.
	 */
	public GetRawDamage(target: Unit): number
	/**
	 * How many echoes reach `target`: each other enemy unit the slam hits, within
	 * `echo_slam_echo_search_range` of Earthshaker and seen now, sends echoes to every enemy within
	 * `echo_slam_echo_range` of it but itself. A hero or a clone sends two, a creep or an illusion
	 * one, a building none.
	 */
	public EchoesAt(target: Unit): number
	public get AppliesUnitState(): bigint
	/** As far as the Aftershock goes that stuns; nobody without it. */
	public HoldReachOf(target: Unit): number
	/** It holds only the units within the Aftershock's range of Earthshaker, not all it strikes; an echo none. */
	public StatesOnAt(target: Unit, time: number): bigint
}
