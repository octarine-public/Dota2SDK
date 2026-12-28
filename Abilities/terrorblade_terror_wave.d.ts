// AUTO-GENERATED - do not edit.
/**
 * Terror Wave: `scepter_spawn_delay` after the cast, which has no cast point, a wave spreads out of
 * Terrorblade - his thinker shows the cast, the wave's own particle the moment it sets out.
 */
declare class terrorblade_terror_wave extends Ability {
	/** The wave is `SetsOut` ahead of the way its `Speed` takes it. */
	public get WaveLead(): number
	/** It takes those from where its `Speed` takes it out to its edge. */
	public get WaveDepth(): number
	/** Its wave spreads out of the caster at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	/**
	 * How far out it takes units: a tick's way at a time it goes on till it is `SetsOut` past
	 * `scepter_radius`, and once there it still takes those as far ahead of it.
	 */
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The wave fears the units it reaches: they run, doing nothing else. */
	public get AppliesUnitState(): bigint
	public GetBaseActivationDelayForLevel(level: number): number
}
