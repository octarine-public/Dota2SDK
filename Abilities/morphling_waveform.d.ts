// AUTO-GENERATED - do not edit.
declare class morphling_waveform extends Ability implements INuke {
	/** Its cast dodges the projectiles flying at its caster. */
	public get Disjoints(): boolean
	public IsNuke(): this is INuke
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** Its cast moves its caster: Morphling surges to the point as water. */
	public get MovesCaster(): boolean
	/**
	 * The rush cast from `from` at `toward`, starting at `landsAt`: `speed` fast toward the point,
	 * its cast range that way at most - and no farther than the wave he rides goes in whole ticks,
	 * which ends up to a tick's way short of the point.
	 */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** On his way Morphling is invulnerable. */
	public get AppliesUnitState(): bigint
	/** The invulnerability is his own. */
	public get StatesOnCaster(): boolean
	/** Cast for its invulnerability, the surge goes its whole way the way he faces, no turn before it. */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/** He is invulnerable for as long as such a way takes (`StatesSpotOf`). */
	public GuardDuration(_target: Unit): number
}
