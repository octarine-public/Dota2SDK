// AUTO-GENERATED - do not edit.
/**
 * Hand of God: heals Chen and every ally at once. With the Scepter he channels it, and the immunity
 * to debuffs it gives meanwhile (`debuff_immune_radius`) is his allies' alone, not his.
 */
declare class chen_hand_of_god extends Ability implements IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public GetHealthRestore(_target: Unit): number
	public GetBaseAOERadiusForLevel(_level: number): number
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/**
	 * With its talent (`does_purge`) the cast lays a strong dispel on Chen and his allies; read off
	 * the class, before any unit carries it, at its best.
	 */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
	public get DispelsAllies(): boolean
}
