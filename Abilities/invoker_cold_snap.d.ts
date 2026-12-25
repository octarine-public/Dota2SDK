// AUTO-GENERATED - do not edit.
declare class invoker_cold_snap extends invoker_spell_extends implements INuke {
	/**
	 * The freeze the cast sets off at once: `freeze_damage` by Quas's level, as the game's
	 * `levelkey`. The freezes hits set off while it lasts are `modifier_invoker_cold_snap`'s.
	 */
	public get AbilityDamage(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public get AppliesUnitState(): bigint
}
