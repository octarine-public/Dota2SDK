// AUTO-GENERATED - do not edit.
declare class troll_warlord_whirling_axes_melee extends Ability implements INuke {
	public get AbilityImmunityType(): SPELL_IMMUNITY_TYPES
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * With the Scepter the cast lays a basic dispel on Troll; read off the class, before any unit
	 * carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
