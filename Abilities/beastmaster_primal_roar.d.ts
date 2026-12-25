// AUTO-GENERATED - do not edit.
/**
 * Primal Roar: `damage` to the unit it is cast at, stunned for `duration`, and `side_damage` to the
 * enemies within `damage_radius` of the line from Beastmaster to it, who are only shoved aside.
 */
declare class beastmaster_primal_roar extends Ability implements INuke {
	public get AppliesUnitState(): bigint
	public IsNuke(): this is INuke
	/** Round its target the roar strikes the units as far off as beside its way there: `damage_radius`. */
	public get SplashRadius(): number
	public GetBaseDamageForLevel(level: number): number
	public get Beside(): IThreatAbility
	/**
	 * A unit in the way of a roar at `centre`, not one round it: within `damage_radius` of its line,
	 * as far from the middle of it as `centre` is from Beastmaster.
	 */
	public TakesBeside(centre: Unit, position: Vector3, hull: number): boolean
}
