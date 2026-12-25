// AUTO-GENERATED - do not edit.
declare class phantom_lancer_spirit_lance extends Ability implements INuke {
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** With the talent alone the lances of his illusions hurt (`illusion_lance_damage_pct`). */
	public get IllusionsThrow(): boolean
	/**
	 * `lance_damage`, or with the talent `illusion_lance_damage_pct` percent of it while what flies at
	 * `target` is a lance of his illusions alone, or one of theirs has just been thrown.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
}
