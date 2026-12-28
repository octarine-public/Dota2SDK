// AUTO-GENERATED - do not edit.
declare class spectre_spectral_dagger extends Ability implements INuke {
	/** The game sends its projectile past any dodge. */
	public get Disjointable(): boolean
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
}
