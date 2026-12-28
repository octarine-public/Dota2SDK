// AUTO-GENERATED - do not edit.
declare class keeper_of_the_light_chakra_magic extends Ability implements IManaRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public GetManaRestore(_target: Unit): number
	public IsManaRestore(): this is IManaRestore<Unit>
	/**
	 * With its talent (`strong_dispel`) the cast lays a strong dispel on the unit it is cast at;
	 * read off the class, before any unit carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
