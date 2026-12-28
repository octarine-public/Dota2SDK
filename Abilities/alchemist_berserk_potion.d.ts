// AUTO-GENERATED - do not edit.
declare class alchemist_berserk_potion extends Ability {
	public get ProjectileAttachment(): string
	public GetBaseSpeedForLevel(level: number): number
	/** The potion lays a basic dispel on the unit it lands on. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	/** The dispel comes as the potion gets to `target`: its flight there. */
	public DispelDelay(target: Unit): number
}
