// AUTO-GENERATED - do not edit.
/**
 * Consume: Lifestealer bursts out of the unit he is in at once, for the damage of his Infest within
 * its radius of that unit (`ComesOutOf`).
 */
declare class life_stealer_consume extends Ability {
	public get DamageType(): DAMAGE_TYPES
	/** Infest's `damage` at its own level. */
	public GetBaseDamageForLevel(_level: number): number
	/** Infest's `radius`. */
	public GetBaseAOERadiusForLevel(_level: number): number
	/** The unit Lifestealer is in, while it is seen to carry him. */
	public ComesOutOf(_target: Unit): Nullable<Unit>
}
