// AUTO-GENERATED - do not edit.
declare class visage_soul_assumption extends Ability implements INuke {
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * `soul_base_damage` and `soul_charge_damage` for each charge: those a bolt flying at `target` was
	 * thrown with, as the particle it flies as tells, else those Visage has now.
	 */
	public GetRawDamage(target: Unit): number
}
