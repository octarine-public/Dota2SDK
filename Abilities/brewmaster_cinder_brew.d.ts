// AUTO-GENERATED - do not edit.
declare class brewmaster_cinder_brew extends Ability implements INuke {
	/** The barrel hits for physical damage (`barrel_impact_damage`), whatever type the data names for the brew. */
	public DamageTypeOf(data: AbilityData): DAMAGE_TYPES
	/** The barrel's impact deals `barrel_impact_damage` at every level: a nuke, known of the class itself. */
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	/** The barrel hurts whom it rolls into itself, `barrel_width`; the brew it spills reaches farther. */
	public get ProjectileRadius(): number
	/** The brew and the barrel fly as a projectile each, side by side: the barrel alone hurts. */
	public get WaveSpan(): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
