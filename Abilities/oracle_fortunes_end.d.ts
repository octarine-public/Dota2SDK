// AUTO-GENERATED - do not edit.
declare class oracle_fortunes_end extends Ability implements INuke {
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** An ally it is cast at takes none. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetBaseChannelTimeForLevel(level: number): number
}
