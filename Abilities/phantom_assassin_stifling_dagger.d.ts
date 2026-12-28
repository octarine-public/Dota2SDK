// AUTO-GENERATED - do not edit.
declare class phantom_assassin_stifling_dagger extends Ability implements INuke {
	/** The dagger strikes as an attack of hers. */
	public get StrikesAsAttack(): boolean
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * `base_damage` and her attack at the roll `context` asks for, the lowest with none named, changed
	 * by `attack_factor` percent.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
}
