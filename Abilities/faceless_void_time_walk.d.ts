// AUTO-GENERATED - do not edit.
/** Time Walk: Faceless Void rushes `speed` fast toward the point, as far as `range` that way. */
declare class faceless_void_time_walk extends Ability {
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public IsBlink(): boolean
	/** The rush cast from `from` at `toward`, starting at `landsAt`: its reach that way at most. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** On his way Faceless Void is invulnerable. */
	public get AppliesUnitState(): bigint
	/** The invulnerability is his own. */
	public get StatesOnCaster(): boolean
	/** Cast for its invulnerability, the rush goes its whole way the way he faces, no turn before it. */
	public StatesSpotOf(caster: Unit): Nullable<Vector3>
	/** He is invulnerable for as long as such a way takes (`StatesSpotOf`). */
	public GuardDuration(_target: Unit): number
}
