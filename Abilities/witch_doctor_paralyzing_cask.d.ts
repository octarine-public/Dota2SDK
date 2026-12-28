// AUTO-GENERATED - do not edit.
/** Paralyzing Cask: a cask that stuns a unit and bounces on, `bounce_bonus_damage` harder each time. */
declare class witch_doctor_paralyzing_cask extends Ability implements INuke {
	/** The game sends its projectile past any dodge. */
	public get Disjointable(): boolean
	public IsNuke(): this is INuke
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** `base_damage`, and `bounce_bonus_damage` for each bounce behind a cask now flying at `target`. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public get AppliesUnitState(): bigint
}
