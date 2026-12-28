// AUTO-GENERATED - do not edit.
/**
 * Dispose: Marci throws a unit of either side over her back. It is stunned while it flies
 * (`air_duration`), and where it comes down every enemy within `landing_radius` takes the damage,
 * itself among them when it is one.
 */
declare class marci_grapple extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** The unit thrown is stunned in the air. */
	public get HitUnitState(): bigint
	/** The hold starts as she throws, the blow comes as the unit lands. */
	public get HoldsAtOnce(): boolean
	public get Beside(): IThreatAbility
	/** Within `landing_radius` of where she throws it: `throw_distance_behind` behind her. */
	public TakesBeside(_centre: Unit, position: Vector3, hull: number): boolean
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
