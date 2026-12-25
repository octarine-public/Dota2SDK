// AUTO-GENERATED - do not edit.
/**
 * Rattlecage: each `damage_threshold` of damage its bearer takes throws a projectile at up to
 * `target_count` enemies within `radius`, `projectile_damage` physical damage each.
 */
declare class item_rattlecage extends Item {
	public get ProjectileAttachment(): string
	/** Its projectiles are physical: the data names no type. */
	public get DamageType(): DAMAGE_TYPES
	/** Its projectiles are damage reflected: no spell amplification raises them. */
	public SpellAmplifyOn(): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
}
