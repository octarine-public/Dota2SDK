// AUTO-GENERATED - do not edit.
/** Brain Sap: the health it takes off an enemy, pure, comes to Bane as he casts it. */
declare class bane_brain_sap extends Ability implements INuke, IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/** What it takes off the enemy he casts it at (`StatesTargetOf`), no more than that one has. */
	public GetHealthRestore(target: Unit): number
	/** The enemy in his cast range it takes the most health off. */
	public StatesTargetOf(caster: Unit): Nullable<Unit>
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
}
