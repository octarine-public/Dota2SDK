// AUTO-GENERATED - do not edit.
declare class omniknight_hammer_of_purity extends Ability implements INuke {
	public get ProjectileAttachment(): string
	public get CastRange(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
}
