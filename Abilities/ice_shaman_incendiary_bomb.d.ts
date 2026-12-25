// AUTO-GENERATED - do not edit.
declare class ice_shaman_incendiary_bomb extends Ability {
	public get ProjectileAttachment(): string
	public GetBaseSpeedForLevel(_level: number): number
	/** The bomb burns the unit it hits: `burn_damage` a second, each half a second for `duration`. */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
