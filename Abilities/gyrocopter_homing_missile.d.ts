// AUTO-GENERATED - do not edit.
declare class gyrocopter_homing_missile extends Ability implements INuke {
	/** The missile is a unit, no projectile a dodge takes. */
	public get Disjointable(): boolean
	public get AppliesUnitState(): bigint
	public IsNuke(): this is INuke
	/** The unit `missile`, one of this ability's, flies at; `undefined` while that is not known. */
	public TargetOf(missile: Unit): Nullable<Unit>
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
}
