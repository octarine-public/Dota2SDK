// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's E.M.P.: `delay` after the cast it deals `damage` to the enemies within
 * `area_of_effect` and gives Invoker mana for each of them.
 */
declare class invoker_emp_dc extends invoker_spell_extends implements INuke {
	public IsNuke(): this is INuke
	/** The damage it deals by Wex's level, as the game's `levelkey`. */
	public get AbilityDamage(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	/** The damage it deals to each enemy, by Wex. */
	public GetBaseDamageForLevel(level: number): number
}
