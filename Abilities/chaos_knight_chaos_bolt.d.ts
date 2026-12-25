// AUTO-GENERATED - do not edit.
declare class chaos_knight_chaos_bolt extends Ability implements INuke {
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** Rolled between `damage_min` and `damage_max` (`IDamageContext.Strength`); the least by default. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public get AppliesUnitState(): bigint
}
