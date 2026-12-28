// AUTO-GENERATED - do not edit.
declare class oracle_fortunes_end extends ChargedChannel implements INuke {
	/** The game sends its projectile past any dodge. */
	public get Disjointable(): boolean
	/**
	 * The bolt takes a cyclone off the unit it lands on before it hurts and roots it: leaving the
	 * game keeps it off, an invulnerability alone does not.
	 */
	public get KeptOffBy(): bigint
	/** Once he channels, the bolt goes at its target however far that has got. */
	public BreakRangeOf(target: IPredictionTarget): number
	public get ProjectileAttachment(): string
	/** The bolt leaves the hand his channel holds out as it ends. */
	public GetProjectileStartingPosition(pos: Vector3, ang: QAngle, scale?: number): Vector3
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** An ally it is cast at takes none. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetBaseChannelTimeForLevel(level: number): number
	/** It roots the enemies round its target; an ally it is cast at it only dispels. */
	public get AppliesUnitState(): bigint
	/** The root of the bolt under way, or of the last one let go, by how long it was channelled (`Charged`). */
	public GetAppliedDuration(target: Unit): number
}
