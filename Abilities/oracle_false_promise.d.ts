// AUTO-GENERATED - do not edit.
declare class oracle_false_promise extends Ability {
	public get IsInvisibility(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** Its cast lays a strong dispel on its target: stuns and hexes go too. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/**
	 * Its unit cannot die while it stands: the damage it takes is held off till it ends
	 * (`AVOID_DAMAGE_AFTER_REDUCTIONS`), then dealt against the heal held with it.
	 */
	public get KeepsAlive(): boolean
}
