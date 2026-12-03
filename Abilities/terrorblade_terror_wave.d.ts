// AUTO-GENERATED - do not edit.
declare class terrorblade_terror_wave extends Ability {
	/** Its wave spreads out of the caster at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The wave fears the units it reaches: they run, doing nothing else. */
	public get AppliesUnitState(): bigint
	public GetBaseActivationDelayForLevel(level: number): number
}
