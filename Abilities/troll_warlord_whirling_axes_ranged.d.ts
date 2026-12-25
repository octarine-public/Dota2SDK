// AUTO-GENERATED - do not edit.
declare class troll_warlord_whirling_axes_ranged extends Ability implements INuke {
	public get EndRadius(): number
	/** Each axe flies its own line `axe_width` wide: the cone is the spread of the axes. */
	public get ProjectileEndRadius(): number
	/** An axe hits where it flies, not a cone's width ahead of it. */
	public get FrontLead(): number
	/** The axes are thrown together, and a unit takes one of them. */
	public get WaveSpan(): number
	public get AbilityImmunityType(): SPELL_IMMUNITY_TYPES
	public IsNuke(): this is INuke
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
}
